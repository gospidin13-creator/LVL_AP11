import { db } from 'sdk';
import { eq } from 'sdk/db';
import { users } from '../schema.js';

export async function upsertTelegramUser(telegramUser) {
  if (!telegramUser || !Number.isSafeInteger(telegramUser.id) || telegramUser.id <= 0) {
    throw new TypeError('A valid Telegram user is required');
  }

  const now = new Date();
  const values = {
    id: telegramUser.id,
    firstName: String(telegramUser.first_name ?? '').slice(0, 128),
    lastName: String(telegramUser.last_name ?? '').slice(0, 128),
    username: telegramUser.username ? String(telegramUser.username).slice(0, 64) : null,
    languageCode: String(telegramUser.language_code ?? 'ru').slice(0, 16),
    lastSeenAt: now,
  };

  await db.insert(users)
    .values({ ...values, createdAt: now })
    .onConflictDoUpdate({
      target: users.id,
      set: {
        firstName: values.firstName,
        lastName: values.lastName,
        username: values.username,
        languageCode: values.languageCode,
        lastSeenAt: now,
      },
    })
    .run();

  return await db.select().from(users).where(eq(users.id, telegramUser.id)).get();
}
