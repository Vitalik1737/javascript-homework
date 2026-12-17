const DEFAULT_SETTINGS = Object.freeze({
  badgeColor: "#1f1f1f",
  maxItems: 50,
  autoMarkRead: true
});

export async function getClips() {
  const { clips = [] } = await chrome.storage.local.get({ clips: [] });
  return Array.isArray(clips) ? clips : [];
}

export async function addClip(data) {
  if (!data || !["quote", "page"].includes(data.type)) {
    throw new TypeError("Некорректный тип записи");
  }
  const url = String(data.url || "");
  const text = String(data.text || "");
  const clips = await getClips();
  if (clips.some(clip => clip.url === url && clip.text === text)) {
    return { added: false, reason: "duplicate" };
  }

  const settings = await getSettings();
  const clip = {
    id: crypto.randomUUID(),
    type: data.type,
    text,
    title: String(data.title || ""),
    url,
    createdAt: new Date().toISOString(),
    read: false
  };
  const next = [clip, ...clips].slice(0, settings.maxItems);
  await chrome.storage.local.set({ clips: next });
  return { added: true, clip };
}

export async function removeClip(id) {
  const clips = await getClips();
  await chrome.storage.local.set({ clips: clips.filter(clip => clip.id !== id) });
}

export async function toggleClipRead(id) {
  const clips = await getClips();
  const next = clips.map(clip => clip.id === id ? { ...clip, read: !clip.read } : clip);
  await chrome.storage.local.set({ clips: next });
}

export async function markClipRead(id) {
  const clips = await getClips();
  await chrome.storage.local.set({
    clips: clips.map(clip => clip.id === id ? { ...clip, read: true } : clip)
  });
}

export async function clearReadClips() {
  const clips = await getClips();
  await chrome.storage.local.set({ clips: clips.filter(clip => !clip.read) });
}

export async function getSettings() {
  const { settings = {} } = await chrome.storage.sync.get({ settings: {} });
  return {
    ...DEFAULT_SETTINGS,
    ...settings,
    maxItems: Math.min(200, Math.max(10, Number(settings.maxItems ?? DEFAULT_SETTINGS.maxItems)))
  };
}

export async function saveSettings(settings) {
  const current = await getSettings();
  const next = {
    ...current,
    ...settings,
    maxItems: Math.min(200, Math.max(10, Number(settings.maxItems ?? current.maxItems)))
  };
  await chrome.storage.sync.set({ settings: next });
  const clips = await getClips();
  if (clips.length > next.maxItems) {
    await chrome.storage.local.set({ clips: clips.slice(0, next.maxItems) });
  }
  return next;
}