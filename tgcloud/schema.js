import { table, integer, text, real, boolean, json, index, uniqueIndex, sql } from 'sdk/db';

// Initial schema only. It is not a full copy of the current Supabase schema.
// Serverless SQLite does not enforce foreign keys; validate relations in code.
export const users = table('users', {
  id: integer('id').primaryKey(),
  firstName: text('first_name').notNull().default(''),
  lastName: text('last_name').notNull().default(''),
  username: text('username'),
  languageCode: text('language_code').notNull().default('ru'),
  onboardingCompleted: boolean('onboarding_completed').notNull().default(false),
  age: integer('age'),
  sex: text('sex'),
  heightCm: real('height_cm'),
  weightKg: real('weight_kg'),
  goal: text('goal'),
  experience: text('experience'),
  equipment: text('equipment').notNull().default('full_gym'),
  sessionMinutes: integer('session_minutes').notNull().default(45),
  focus: text('focus').notNull().default('balanced'),
  xp: integer('xp').notNull().default(0),
  level: integer('level').notNull().default(1),
  streak: integer('streak').notNull().default(0),
  bestStreak: integer('best_streak').notNull().default(0),
  premiumUntil: text('premium_until'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  lastSeenAt: integer('last_seen_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
}, (t) => ({
  usernameIndex: index('idx_users_username').on(t.username),
}));

export const userStates = table('user_states', {
  userId: integer('user_id').primaryKey(),
  state: text('state').notNull().default('home'),
  payload: json('payload'),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export const workoutSessions = table('workout_sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  day: text('day').notNull(),
  status: text('status').notNull().default('planned'),
  feedback: text('feedback'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
}, (t) => ({
  userDayUnique: uniqueIndex('uidx_workout_sessions_user_day').on(t.userId, t.day),
}));

export const workoutSets = table('workout_sets', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  sessionId: integer('session_id').notNull(),
  exerciseKey: text('exercise_key').notNull(),
  setNumber: integer('set_number').notNull(),
  reps: integer('reps'),
  loadKg: real('load_kg'),
  completedAt: integer('completed_at', { mode: 'timestamp' }),
}, (t) => ({
  sessionIndex: index('idx_workout_sets_session').on(t.sessionId),
  userIndex: index('idx_workout_sets_user').on(t.userId),
}));

export const foodEntries = table('food_entries', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  day: text('day').notNull(),
  title: text('title').notNull(),
  amountGrams: real('amount_grams'),
  caloriesEstimate: real('calories_estimate'),
  proteinGrams: real('protein_grams'),
  fatGrams: real('fat_grams'),
  carbsGrams: real('carbs_grams'),
  source: text('source').notNull().default('manual'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
}, (t) => ({
  userDayIndex: index('idx_food_entries_user_day').on(t.userId, t.day),
}));

export const waterEntries = table('water_entries', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  day: text('day').notNull(),
  millilitres: integer('millilitres').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
}, (t) => ({
  userDayIndex: index('idx_water_entries_user_day').on(t.userId, t.day),
}));

export const progressEvents = table('progress_events', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  eventKey: text('event_key').notNull(),
  eventType: text('event_type').notNull(),
  xpDelta: integer('xp_delta').notNull().default(0),
  metadata: json('metadata'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
}, (t) => ({
  userIndex: index('idx_progress_events_user').on(t.userId),
  eventUnique: uniqueIndex('uidx_progress_events_event_key').on(t.eventKey),
}));

export const requestLedger = table('request_ledger', {
  requestKey: text('request_key').primaryKey(),
  userId: integer('user_id').notNull(),
  operation: text('operation').notNull(),
  result: json('result'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
}, (t) => ({
  userIndex: index('idx_request_ledger_user').on(t.userId),
}));
