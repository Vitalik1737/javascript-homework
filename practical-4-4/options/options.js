import { getSettings, saveSettings } from "../utils/storage.js";

const form = document.querySelector("#settings-form");
const color = document.querySelector("#badgeColor");
const maxItems = document.querySelector("#maxItems");
const autoMarkRead = document.querySelector("#autoMarkRead");
const status = document.querySelector("#status");

async function load() {
  const settings = await getSettings();
  color.value = settings.badgeColor;
  maxItems.value = settings.maxItems;
  autoMarkRead.checked = settings.autoMarkRead;
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const count = Number(maxItems.value);
  if (!Number.isInteger(count) || count < 10 || count > 200) {
    status.textContent = "Укажите число от 10 до 200.";
    return;
  }
  await saveSettings({
    badgeColor: color.value,
    maxItems: count,
    autoMarkRead: autoMarkRead.checked
  });
  status.textContent = "Настройки сохранены.";
});

load().catch(error => { status.textContent = error.message; });