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

async function cancelDailyReminders(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const pending = await LocalNotifications.getPending();
    const mine = (pending.notifications || []).filter(n => n.id >= DAILY_ID_START && n.id <= DAILY_ID_END);
    if (mine.length) await LocalNotifications.cancel({ notifications: mine.map(n => ({ id: n.id })) });
  } catch {}
}

export async function scheduleDailyReminders(force = false): Promise<void> {
  if (typeof window === 'undefined' || !dailyRemindersEnabled()) return;
  if (!Capacitor.isNativePlatform()) return;
  try {
    let start = 0;
    try { start = Number(localStorage.getItem(KEY_START) || 0); } catch {}
    if (!start) {
      start = Date.now();
      try { localStorage.setItem(KEY_START, String(start)); } catch {}
    }
    const dayMs = 24 * 60 * 60 * 1000;
    if (Date.now() - start > 14 * dayMs) return;
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') {
      const req = await LocalNotifications.requestPermissions();
      if (req.display !== 'granted') return;
    }
    await LocalNotifications.createChannel({
      id: 'anis_daily_reminders_v3',
      name: 'تذكيرات أنيس المحراب اليومية',
      description: 'تذكير يومي مؤقت بمميزات التطبيق',
      importance: 5,
      visibility: 1,
      sound: 'tasbeeh_azeem',
      vibration: true,
      lights: true,
      lightColor: '#C8A85B',
    });
    if (!force) {
      const pending = await LocalNotifications.getPending();
      if ((pending.notifications || []).some(n => n.id >= DAILY_ID_START && n.id <= DAILY_ID_END)) return;
    } else {
      await cancelDailyReminders();
    }
    const notifications = [];
    for (let d = 0; d < 14; d++) {
      for (const [slot, hour] of [[0, 10], [1, 20]] as const) {
        const at = new Date(start + d * dayMs);
        at.setHours(hour, 0, 0, 0);
        if (at.getTime() <= Date.now()) continue;
        notifications.push({
          id: DAILY_ID_START + d * 2 + slot,
          title: 'أنيس المحراب 🌿',
          body: `${FEATURES[d]} تفاعلك مع معظم أيقونات التطبيق لمدة 14 يومًا يساعد على قبول التطبيق في Google Play وانتشاره، جزاك الله خيرًا. هذه الإشعارات مؤقتة حتى ينتشر التطبيق، ويمكنك إيقافها من بطاقة «الإشعارات اليومية» في الصفحة الرئيسية.`,
          channelId: 'anis_daily_reminders_v3',
          sound: 'tasbeeh_azeem',
          smallIcon: 'ic_launcher',
          iconColor: '#C8A85B',
          autoCancel: true,
          schedule: { at, allowWhileIdle: true },
        });
      }
    }
    if (notifications.length) await LocalNotifications.schedule({ notifications });
  } catch (err) {
    console.warn('daily reminders', err);
  }
}
