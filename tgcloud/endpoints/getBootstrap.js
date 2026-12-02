import { EndpointError } from 'sdk';
import { upsertTelegramUser } from '../lib/users.js';

export default async function (_input, ctx) {
  const telegramUser = ctx?.initData?.user;
  if (!telegramUser?.id) {
    throw new EndpointError('Не удалось подтвердить пользователя Telegram.', { code: 'UNAUTHORIZED' });
  }

  const user = await upsertTelegramUser(telegramUser);
  return {
    status: 'migration_in_progress',
    user: {
      id: user.id,
      firstName: user.firstName,
      username: user.username,
      languageCode: user.languageCode,
      onboardingCompleted: user.onboardingCompleted,
      level: user.level,
      xp: user.xp,
    },
    enabledFeatures: ['telegram_identity', 'basic_bot_commands'],
    pendingFeatures: [
      'mini_app_api', 'onboarding', 'workouts', 'food_diary', 'food_scanner',
      'water', 'analytics', 'ai_coach', 'companion', 'friends', 'battle_pass',
      'fitcoins', 'shop', 'reminders', 'stars_payments', 'admin_tools',
    ],
  };
}
