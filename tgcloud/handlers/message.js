import { api } from 'sdk';
import { upsertTelegramUser } from '../lib/users.js';
import { parseBotCommand, safeName } from '../lib/text.js';
import { MAIN_MENU, START_INLINE_MENU } from '../lib/menu.js';

const HELP_TEXT = [
  '<b>FitBot — твой тренировочный помощник</b>',
  '',
  'В FitBot задуманы тренировки, дневник питания, вода, статистика, достижения и социальные функции.',
  '',
  '<b>Команды</b>',
  '/start — начать работу',
  '/help — помощь',
  '/support — поддержка',
  '/terms — условия сервиса',
  '/privacy — конфиденциальность',
].join('\n');

async function send(chatId, text, extra = {}) {
  await api.sendMessage({ chat_id: chatId, text, parse_mode: 'HTML', ...extra });
}

export default async function (message) {
  const chatId = message?.chat?.id;
  const telegramUser = message?.from;
  if (!Number.isSafeInteger(chatId) || !telegramUser) return;

  await upsertTelegramUser(telegramUser);
  const command = parseBotCommand(message.text);

  if (command === 'start') {
    await send(
      chatId,
      `Привет, ${safeName(telegramUser)}!\n\nЭто новая подготовительная версия FitBot. Сейчас мы переносим функции в Telegram Serverless и проверяем их отдельно от действующего бота.`,
      { reply_markup: START_INLINE_MENU },
    );
    return;
  }
  if (command === 'help') {
    await send(chatId, HELP_TEXT, { reply_markup: MAIN_MENU });
    return;
  }
  if (command === 'support') {
    await send(chatId, 'Поддержка FitBot: напиши в @Fit_SUPP0RT. Не отправляй пароли, коды входа или API-ключи.');
    return;
  }
  if (command === 'terms') {
    await send(chatId, 'Условия сервиса будут доступны в Mini App после переноса и проверки юридических документов.');
    return;
  }
  if (command === 'privacy') {
    await send(chatId, 'Политика конфиденциальности будет опубликована в Mini App после проверки того, какие данные и где хранятся в новой версии.');
    return;
  }
  if (command === 'app') {
    await send(chatId, 'Mini App пока не подключён к Serverless: сначала завершим перенос API и проверим сохранность данных.');
    return;
  }
  // Other commands stay quiet until their feature modules are ported and tested.
}
