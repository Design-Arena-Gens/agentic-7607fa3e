'use client';

import dayjs from 'dayjs';
import { useMemo } from 'react';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const events = [
  {
    time: '09:30',
    title: 'Studio Lighting Review',
    location: 'Apple Park · Studio B',
    color: 'bg-gradient-to-r from-blue-500/80 to-indigo-500/80'
  },
  {
    time: '11:00',
    title: 'Keynote Dry Run',
    location: 'Steve Jobs Theater',
    color: 'bg-gradient-to-r from-rose-500/80 to-orange-500/70'
  },
  {
    time: '14:00',
    title: 'macOS Experience QA',
    location: 'Remote · FaceTime',
    color: 'bg-gradient-to-r from-emerald-500/80 to-teal-500/70'
  }
];

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const today = dayjs();
  const startOfMonth = today.startOf('month');
  const startDay = startOfMonth.day() === 0 ? 6 : startOfMonth.day() - 1;
  const daysInMonth = today.daysInMonth();

  const calendarGrid = useMemo(() => {
    const cells = [] as { date: dayjs.Dayjs; currentMonth: boolean }[];
    for (let i = startDay - 1; i >= 0; i--) {
      cells.push({ date: startOfMonth.subtract(i + 1, 'day'), currentMonth: false });
    }
    for (let i = 0; i < daysInMonth; i++) {
      cells.push({ date: startOfMonth.add(i, 'day'), currentMonth: true });
    }
    while (cells.length % 7 !== 0) {
      const last = cells[cells.length - 1]?.date ?? startOfMonth;
      cells.push({ date: last.add(1, 'day'), currentMonth: false });
    }
    return cells;
  }, [daysInMonth, startDay, startOfMonth]);

  return (
    <WindowScaffold
      title="Calendar"
      chromeColor="from-purple-700/80 via-indigo-800/80 to-blue-900/80"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={<div className="text-sm text-white/70">WWDC Week · {today.format('MMMM YYYY')}</div>}
    >
      <div className="grid grid-cols-[2fr_1fr] gap-6 h-full">
        <section className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-3xl">
          <header className="flex items-center justify-between text-sm text-white/70">
            <p className="uppercase tracking-[0.3em]">{today.format('dddd')}</p>
            <p className="text-white text-lg font-semibold">{today.format('MMM D')}</p>
          </header>
          <div className="mt-6 grid grid-cols-7 gap-3 text-center">
            {weekdays.map(day => (
              <div key={day} className="text-xs uppercase tracking-[0.2em] text-white/40">
                {day}
              </div>
            ))}
            {calendarGrid.map(cell => {
              const isToday = cell.date.isSame(today, 'day');
              return (
                <div
                  key={cell.date.toString()}
                  className={`aspect-square rounded-2xl border flex items-center justify-center text-sm transition ${
                    isToday
                      ? 'border-white/40 bg-white/20 text-white font-semibold shadow-lg'
                      : cell.currentMonth
                        ? 'border-white/10 text-white/75 hover:bg-white/10'
                        : 'border-white/0 text-white/30'
                  }`}
                >
                  {cell.date.date()}
                </div>
              );
            })}
          </div>
        </section>
        <aside className="rounded-3xl bg-white/5 border border-white/10 p-6 space-y-4 backdrop-blur-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Today</p>
          <div className="space-y-3">
            {events.map(event => (
              <div key={event.title} className={`${event.color} rounded-2xl p-[1px] shadow-lg`}
              >
                <div className="rounded-2xl bg-black/80 p-4 h-full border border-white/5">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/40">{event.time}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{event.title}</p>
                  <p className="text-xs text-white/60">{event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </WindowScaffold>
  );
}
