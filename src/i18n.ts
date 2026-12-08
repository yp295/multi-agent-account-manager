export type AppLanguage = "id";

const LANGUAGE_STORAGE_KEY = "maam_language";

function loadLanguage(): AppLanguage {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, "id");
  } catch {
  }
  return "id";
}

let language: AppLanguage = loadLanguage();
document.documentElement.lang = language;

export function getLanguage(): AppLanguage {
  return language;
}

export function setLanguage(_next: AppLanguage): void {
  language = "id";
  document.documentElement.lang = "id";
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, "id");
  } catch {
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type MessageValue = string | number | boolean | null | undefined;

function interpolate(message: string, values: MessageValue[]): string {
  if (values.length === 0) return message;
  return message.replace(/\{(\d+)\}/g, (placeholder, index) =>
    Number(index) < values.length ? String(values[Number(index)]) : placeholder
  );
}

export function t(source: string, ...values: MessageValue[]): string {
  return interpolate(source, values);
}

export function tHtml(source: string, ...values: MessageValue[]): string {
  return interpolate(escapeHtml(source), values);
}
