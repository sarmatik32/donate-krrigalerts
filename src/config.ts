/**
 * Конфігурація bio-сторінки для донатів
 * 
 * УСІ ПОСИЛАННЯ ТА НОМЕРИ КАРТОК МОЖНА ЗМІНИТИ ТУТ.
 */

export interface AppConfig {
  MONOBANK_URL: string;
  PUMB_URL: string;
  SENSE_URL: string;
  CARD_1: string;
  CARD_1_NAME: string;
  CARD_1_BANK: string;
  CARD_2: string;
  CARD_2_NAME: string;
  CARD_2_BANK: string;
  TELEGRAM_CHANNEL_URL: string;
  TELEGRAM_CHAT_URL: string;
  LOGO_PATH: string;
  SLOGAN: string;
  PAGE_TITLE: string;
  SUBTITLE: string;
}

export const CONFIG: AppConfig = {
  MONOBANK_URL: "https://send.monobank.ua/jar/AGQR1fLMcP",
  PUMB_URL: "https://mobile-app.pumb.ua/EVRW",
  SENSE_URL: "https://app.sensebank.ua/0SKA",
  CARD_1: "4441 1111 2317 2383",
  CARD_1_NAME: "Основна картка (Monobank)",
  CARD_1_BANK: "Monobank",
  CARD_2: "5355 2800 5205 6783",
  CARD_2_NAME: "Резервна картка ",
  CARD_2_BANK: "РЕЗЕРВ",
  TELEGRAM_CHANNEL_URL: "https://t.me/+U6A7szYMP8VhMGJi",
  TELEGRAM_CHAT_URL: "https://t.me/+S7qBjr8nNChkNWNi",
  LOGO_PATH: "/logo.webp",
  SLOGAN: "Донат — це твій спосіб діяти",
  PAGE_TITLE: "Оперативне Оповіщення Кривий Ріг",
  SUBTITLE: "Твоя підтримка допомагає нам надавати оперативні сповіщення цілодобово"
};
