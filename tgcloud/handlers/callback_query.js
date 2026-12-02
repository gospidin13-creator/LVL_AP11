import { api } from 'sdk';

export default async function (query) {
  const callbackId = query?.id;
  const chatId = query?.message?.chat?.id;
  const action = String(query?.data ?? '');
  if (!callbackId) return;

  await api.answerCallbackQuery({ callback_query_id: callbackId });
  if (!Number.isSafeInteger(chatId)) return;

  if (action === 'menu:help') {
    await api.sendMessage({ chat_id: chatId, text: 'Команды: /start, /help, /support, /terms, /privacy.' });
  } else if (action === 'menu:support') {
    await api.sendMessage({ chat_id: chatId, text: 'Поддержка FitBot: @Fit_SUPP0RT. Не отправляй секреты и коды входа.' });
  } else if (action === 'menu:app') {
    await api.sendMessage({ chat_id: chatId, text: 'Mini App будет подключён после переноса и проверки всех API-маршрутов.' });
  }
}
