'use client';
import { useEffect, useState } from 'react';
import { dailyRemindersEnabled, scheduleDailyReminders, setDailyRemindersEnabled } from '@/lib/daily-reminders';

export default function DailyRemindersCard() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    setOn(dailyRemindersEnabled());
    scheduleDailyReminders(true).catch(() => {});
  }, []);
  return (
    <div className="max-w-xl mx-auto px-4 mt-3">
      <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#C8A85B] bg-[#FFFDF8] px-4 py-3 shadow">
        <div>
          <p className="font-black text-[#123B2A]" style={{ fontFamily: "'Tajawal', sans-serif" }}>🔔 الإشعارات اليومية</p>
          <p className="text-xs text-[#5C410D]" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            تذكير مؤقت لمدة 14 يومًا بمميزات التطبيق، ويمكنك إيقافه من هنا
          </p>
        </div>
        <button
          type="button"
          aria-label="الإشعارات اليومية"
          onClick={async () => { const next = !on; setOn(next); await setDailyRemindersEnabled(next); }}
          className={`shrink-0 px-4 py-2 rounded-full font-black text-sm ${on ? 'bg-[#123B2A] text-[#FFD700]' : 'bg-gray-200 text-gray-600'}`}
          style={{ fontFamily: "'Tajawal', sans-serif" }}
        >
          {on ? 'مفعّلة' : 'موقوفة'}
        </button>
      </div>
    </div>
  );
}
