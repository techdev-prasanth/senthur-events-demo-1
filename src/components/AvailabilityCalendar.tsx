import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DayAvailabilitySummary } from '../types';
import { useLanguage } from '../i18n';

interface AvailabilityCalendarProps {
  monthKey: string; // YYYY-MM
  days: DayAvailabilitySummary[];
  selectedDate: string;
  loading: boolean;
  onChangeMonth: (nextMonthKey: string) => void;
  onSelectDate: (date: string) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function shiftMonth(monthKey: string, delta: number): string {
  const [y, m] = monthKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}`;
}

function formatMonthLabel(monthKey: string, language: 'en' | 'ta'): string {
  const [y, m] = monthKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, 1));
  return dt.toLocaleDateString(language === 'ta' ? 'ta-IN' : 'en-IN', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function statusMeta(status: DayAvailabilitySummary['status']) {
  switch (status) {
    case 'available':
      return {
        label: 'Open',
        cellClass:
          'border-[#244C3A]/15 bg-[#EDF5EE] text-[#244C3A] hover:border-[#244C3A] hover:bg-[#C8E6C9]/70',
      };
    case 'partial':
      return {
        label: 'Partial',
        cellClass:
          'border-[#C5A46D] bg-[#FFFDF5] text-[#244C3A] hover:bg-[#EDF5EE]',
      };
    case 'pending':
      return {
        label: 'Pending',
        cellClass:
          'border-[#C5A46D] bg-[#E8DDC8]/75 text-[#49382C] hover:bg-[#E8DDC8]',
      };
    case 'booked':
      return {
        label: 'Booked',
        cellClass:
          'border-[#244C3A] bg-[#244C3A] text-[#FFFDF5] hover:bg-[#1A382A]',
      };
    case 'unavailable':
    default:
      return {
        label: 'Closed',
        cellClass:
          'border-[#49382C]/10 bg-[#49382C]/6 text-[#49382C]/45 hover:border-[#49382C]/25',
      };
  }
}

export function AvailabilityCalendar({
  monthKey,
  days,
  selectedDate,
  loading,
  onChangeMonth,
  onSelectDate,
}: AvailabilityCalendarProps) {
  const { language, t } = useLanguage();
  const [year, monthNum] = monthKey.split('-').map(Number);
  const firstWeekday = new Date(Date.UTC(year, monthNum - 1, 1)).getUTCDay();

  return (
    <div className="rounded-lg border border-[#244C3A]/12 bg-[#FFFDF5] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-[#244C3A]/10 pb-4">
        <button
          type="button"
          onClick={() => onChangeMonth(shiftMonth(monthKey, -1))}
          aria-label={t('Previous month')}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#244C3A]/20 text-[#244C3A] transition-colors hover:bg-[#EDF5EE]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <h2 className="font-display text-2xl font-semibold text-[#244C3A] sm:text-3xl">
          {formatMonthLabel(monthKey, language)}
        </h2>

        <button
          type="button"
          onClick={() => onChangeMonth(shiftMonth(monthKey, 1))}
          aria-label={t('Next month')}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#244C3A]/20 text-[#244C3A] transition-colors hover:bg-[#EDF5EE]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center sm:gap-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-1 text-[11px] font-medium tracking-[0.12em] uppercase text-[#6F9674]"
          >
            {t(day)}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div
        className={`mt-2 grid grid-cols-7 gap-1.5 sm:gap-2 ${
          loading ? 'opacity-60 transition-opacity' : ''
        }`}
        role="grid"
        aria-label={
          language === 'ta'
            ? `${formatMonthLabel(monthKey, language)} மாதத்திற்கான கிடைக்கும் தேதி நாட்காட்டி`
            : `${t('Availability calendar')} for ${formatMonthLabel(monthKey, language)}`
        }
      >
        {Array.from({ length: firstWeekday }).map((_, i) => (
          <div key={`empty-${i}`} aria-hidden="true" />
        ))}

        {days.map((day) => {
          const dayNum = Number(day.date.slice(8, 10));
          const isSelected = selectedDate === day.date;
          const canSelect = day.availableSlotsCount > 0;
          const meta = statusMeta(day.status);

          return (
            <button
              key={day.date}
              type="button"
              disabled={!canSelect}
              onClick={() => onSelectDate(day.date)}
              aria-pressed={isSelected}
              aria-label={`${day.date}: ${t(meta.label)}`}
              className={`flex min-h-[54px] flex-col items-center justify-center rounded-md border p-1 transition-all duration-150 disabled:cursor-not-allowed sm:min-h-[68px] sm:p-2 ${meta.cellClass} ${
                isSelected ? 'ring-2 ring-[#244C3A] ring-offset-2 ring-offset-[#FFFDF5]' : ''
              }`}
            >
              <span className="text-sm font-semibold tabular-nums sm:text-base">
                {dayNum}
              </span>
              <span className="mt-0.5 hidden text-[10px] font-medium tracking-wide sm:block">
                {t(meta.label)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Explicit legend (color + text label, never color alone) */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#244C3A]/10 pt-4 text-xs text-[#49382C]">
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-sm border border-[#244C3A]/20 bg-[#EDF5EE]" />
          {t('Available')}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-sm border border-[#C5A46D] bg-[#FFFDF5]" />
          {t('Partial')}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-sm border border-[#C5A46D] bg-[#E8DDC8]" />
          {t('Pending')}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-sm border border-[#244C3A] bg-[#244C3A]" />
          {t('Booked')}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-sm border border-[#49382C]/15 bg-[#49382C]/10" />
          {t('Unavailable')}
        </span>
      </div>
    </div>
  );
}
