'use client';
import { Capacitor } from '@capacitor/core';

const KEY_ENABLED = 'anis_daily_reminders_enabled';
const KEY_START = 'anis_daily_reminders_start';
export const DAILY_ID_START = 9100;
export const DAILY_ID_END = 9199;

const FEATURES = [
  'افتح أيقونة «اقرأ القرآن» وتابع وردك من موضع توقفك 📖',
  'جرّب أيقونة «الأذكار» وفعّل أذكار الصباح والمساء 📿',
  'اطّلع على «مواقيت الصلاة» وفعّل أذان الصلوات الخمس 🕌',
  'استمع لتلاوة بصوت قارئك المفضل من أيقونة التلاوة 🎧',
  'جرّب «تصحيح التلاوة» واقرأ على التطبيق ليصحح لك 🎙️',
  'افتح «الإذاعات» واستمع لتلاوات متواصلة طوال اليوم 📻',
  'حمّل صفحات المصحف لتعمل معك دون إنترنت ⬇️',
  'جرّب أيقونة «المكفوفين ونطق السورة» بالصوت 🦯',
  'تابع «الختمة المباركة» وسجّل تقدمك اليومي 🌿',
  'افتح «أركان الإسلام» وعلّمها لأطفالك 🕌',
  'جرّب التفسير من «آيات وتفسير الصفحة» داخل المصحف 📚',
  'فعّل الأذكار التلقائية كل فترة من أيقونة الأذكار 🔔',
  'شارك التطبيق مع أهلك من أيقونة التحميل، صدقة جارية 🤲',
  'بارك الله فيك! أكملت 14 يومًا، جزاك الله خيرًا 🌙',
];

export function dailyRemindersEnabled(): boolean {
  try { return localStorage.getItem(KEY_ENABLED) !== 'off'; } catch { return true; }
}

export async function setDailyRemindersEnabled(on: boolean): Promise<void> {
  try { localStorage.setItem(KEY_ENABLED, on ? 'on' : 'off'); } catch {}
  if (on) await scheduleDailyReminders(true);
  else await cancelDailyReminders();
}

export async function cancelDailyReminders(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const pending = await LocalNotifications.getPending();
    const mine = (pending.notifications || []).filter(n => n.id >= DAILY_ID_START && n.id <= DAILY_ID_END);
    if (mine.length) await LocalNotifications.cancel({ notifications: mine.map(n => ({ id: n.id })) });
  } catch {}
}

export async function scheduleDailyReminders(_force = false): Promise<void> {
  // Removed 2026-12-31 at the owner's request: the temporary 14-day
  // daily-reminders frame/notifications are gone from the app.
  await cancelDailyReminders();
}
