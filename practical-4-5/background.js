const KEY = "domainNotes";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message.type !== "string") return false;

  if (message.type === "GET_DOMAIN_NOTE") {
    (async () => {
      try {
        const { [KEY]: notes = {} } = await chrome.storage.local.get({ [KEY]: {} });
        sendResponse({ ok: true, note: notes[message.payload?.hostname] || "" });
      } catch (error) { sendResponse({ ok: false, error: error.message }); }
    })();
    return true;
  }

  if (message.type === "SAVE_DOMAIN_NOTE") {
    (async () => {
      try {
        const hostname = String(message.payload?.hostname || "").trim();
        const note = String(message.payload?.note || "").trim();
        if (!hostname) throw new Error("Не указан домен");
        const { [KEY]: notes = {} } = await chrome.storage.local.get({ [KEY]: {} });
        if (note) notes[hostname] = { note, updatedAt: new Date().toISOString() };
        else delete notes[hostname];
        await chrome.storage.local.set({ [KEY]: notes });
        sendResponse({ ok: true });
        chrome.runtime.sendMessage({ type: "NOTES_UPDATED" }).catch(() => {});
      } catch (error) { sendResponse({ ok: false, error: error.message }); }
    })();
    return true;
  }

  if (message.type === "GET_ALL_NOTES") {
    (async () => {
      try {
        const { [KEY]: notes = {} } = await chrome.storage.local.get({ [KEY]: {} });
        sendResponse({ ok: true, notes: Object.entries(notes).map(([hostname, value]) => ({
          hostname, note: typeof value === "string" ? value : value.note || "",
          updatedAt: typeof value === "string" ? null : value.updatedAt || null
        })).sort((a,b) => a.hostname.localeCompare(b.hostname)) });
      } catch (error) { sendResponse({ ok: false, error: error.message }); }
    })();
    return true;
  }
  return false;
});