export const MAIN_MENU = {
  keyboard: [
    [{ text: '🏋️ Тренировка' }, { text: '👤 Профиль' }],
    [{ text: '🥗 Питание' }, { text: '💧 Вода' }],
    [{ text: '🏆 Прогресс' }, { text: '❔ Помощь' }],
  ],
  resize_keyboard: true,
  is_persistent: true,
};

export const START_INLINE_MENU = {
  inline_keyboard: [
    [{ text: 'Открыть FitBot', callback_data: 'menu:app' }],
    [{ text: 'Помощь', callback_data: 'menu:help' }, { text: 'Поддержка', callback_data: 'menu:support' }],
  ],
};
