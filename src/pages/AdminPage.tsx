import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  CalendarCog,
  Check,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { EVENT_TYPES, TIME_SLOTS } from '../data/business';
import {
  deleteAdminDateOverride,
  fetchDateAvailability,
  fetchAdminAuthState,
  fetchAdminDashboard,
  fetchMonthAvailability,
  loginAdmin,
  logoutAdmin,
  saveAdminDateOverride,
  setupAdminPassword,
  updateAdminBooking,
  updateAdminConfig,
  updateAdminInquiryStatus,
  updateAdminSlots,
} from '../services/api';
import type {
  AdminDashboardData,
  BookingMode,
  BookingStatus,
  DayAvailabilityDetail,
  DayAvailabilitySummary,
  EventType,
  EventSlotSetting,
  TimeSlotId,
} from '../types';
import { AvailabilityCalendar } from '../components/AvailabilityCalendar';

type AdminTab = 'bookings' | 'availability' | 'inquiries';

export function AdminPage() {
  // Token kept strictly in React memory — never persisted to localStorage
  const [token, setToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [envOverride, setEnvOverride] = useState(false);

  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('bookings');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [bookingDateFilter, setBookingDateFilter] = useState('');
  const [bookingEventFilter, setBookingEventFilter] = useState<'all' | EventType>('all');
  const [bookingSearch, setBookingSearch] = useState('');
  const [dashError, setDashError] = useState('');
  const [dashMessage, setDashMessage] = useState('');
  const [availabilityMonth, setAvailabilityMonth] = useState(() =>
    new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 7)
  );
  const [availabilitySelectedDate, setAvailabilitySelectedDate] = useState(() =>
    new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10)
  );
  const [availabilityDays, setAvailabilityDays] = useState<DayAvailabilitySummary[]>([]);
  const [availabilityDetail, setAvailabilityDetail] = useState<DayAvailabilityDetail | null>(null);
  const [availabilityError, setAvailabilityError] = useState('');
  const [availabilityLoading, setAvailabilityLoading] = useState(true);
  const [availabilityRefresh, setAvailabilityRefresh] = useState(0);

  // Date override editor
  const [ruleDate, setRuleDate] = useState(() =>
    new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10)
  );
  const [ruleMode, setRuleMode] = useState<BookingMode>('multi_slot');
  const [ruleCapacity, setRuleCapacity] = useState(1);
  const [ruleBlocked, setRuleBlocked] = useState(false);
  const [ruleBlockedSlots, setRuleBlockedSlots] = useState<TimeSlotId[]>([]);
  const [ruleNote, setRuleNote] = useState('');

  // Global config editor
  const [defaultMode, setDefaultMode] = useState<BookingMode>('multi_slot');
  const [defaultCapacity, setDefaultCapacity] = useState(1);
  const [pendingReservationMinutes, setPendingReservationMinutes] = useState(15);
  const [slotSettings, setSlotSettings] = useState<EventSlotSetting[]>([]);

  const loadDashboard = useCallback(async (activeToken: string) => {
    setDashError('');
    try {
      const data = await fetchAdminDashboard(activeToken);
      setDashboard(data);
      setDefaultMode(data.config.defaultMode);
      setDefaultCapacity(data.config.defaultDailyCapacity);
      setPendingReservationMinutes(data.config.pendingReservationMinutes);
      setSlotSettings(data.slots);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Unable to load dashboard.');
      if (err instanceof Error && err.message.toLowerCase().includes('sign-in')) {
        setToken(null);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchAdminAuthState(null)
      .then((res) => {
        if (!active) return;
        setConfigured(res.configured);
        setEnvOverride(res.envOverride);
      })
      .catch(() => {
        if (!active) return;
        setAuthError('Unable to reach booking server.');
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (token) {
      void loadDashboard(token);
    }
  }, [token, loadDashboard]);

  useEffect(() => {
    let active = true;
    setAvailabilityLoading(true);
    fetchMonthAvailability(availabilityMonth)
      .then((result) => {
        if (active) {
          setAvailabilityDays(result.days);
          setAvailabilityError('');
        }
      })
      .catch((err) => {
        if (active) {
          setAvailabilityError(err instanceof Error ? err.message : 'Unable to load availability.');
        }
      })
      .finally(() => {
        if (active) setAvailabilityLoading(false);
      });
    return () => {
      active = false;
    };
  }, [availabilityMonth, availabilityRefresh]);

  useEffect(() => {
    let active = true;
    fetchDateAvailability(availabilitySelectedDate)
      .then((detail) => {
        if (active) setAvailabilityDetail(detail);
      })
      .catch((err) => {
        if (active) {
          setAvailabilityDetail(null);
          setAvailabilityError(err instanceof Error ? err.message : 'Unable to load date slots.');
        }
      });
    return () => {
      active = false;
    };
  }, [availabilitySelectedDate, availabilityRefresh]);

  const handleSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await setupAdminPassword(passwordInput);
      setConfigured(true);
      setToken(res.token);
      setPasswordInput('');
      setConfirmPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      const res = await loginAdmin(passwordInput);
      setToken(res.token);
      setPasswordInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await logoutAdmin(token).catch(() => undefined);
    }
    setToken(null);
    setDashboard(null);
  };

  const handleBookingStatus = async (id: string, status: BookingStatus, adminNote?: string) => {
    if (!token) return;
    setDashError('');
    setDashMessage('');
    try {
      await updateAdminBooking(token, id, { status, adminNote });
      setDashMessage(`Booking updated to ${status}.`);
      setAvailabilityRefresh((version) => version + 1);
      await loadDashboard(token);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not update booking.');
    }
  };

  const handleSaveGlobalConfig = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setDashError('');
    setDashMessage('');
    try {
      await updateAdminConfig(token, {
        defaultMode,
        defaultDailyCapacity: defaultCapacity,
        pendingReservationMinutes,
      });
      setDashMessage('Default slot rules saved.');
      setAvailabilityRefresh((version) => version + 1);
      await loadDashboard(token);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not save default rules.');
    }
  };

  const handleSaveSlotSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setDashError('');
    setDashMessage('');
    try {
      await updateAdminSlots(token, slotSettings);
      setDashMessage('Event slot labels and timings saved.');
      setAvailabilityRefresh((version) => version + 1);
      await loadDashboard(token);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not save event slot settings.');
    }
  };

  const handleSaveDateOverride = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setDashError('');
    setDashMessage('');
    try {
      await saveAdminDateOverride(token, {
        date: ruleDate,
        mode: ruleMode,
        capacity: ruleCapacity,
        isBlocked: ruleBlocked,
        blockedSlots: ruleBlockedSlots,
        publicNote: ruleNote.trim(),
      });
      setDashMessage(`Availability rule saved for ${ruleDate}.`);
      setAvailabilityRefresh((version) => version + 1);
      await loadDashboard(token);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not save date rule.');
    }
  };

  const handleDeleteOverride = async (date: string) => {
    if (!token) return;
    setDashError('');
    setDashMessage('');
    try {
      await deleteAdminDateOverride(token, date);
      setDashMessage(`Cleared override for ${date}.`);
      setAvailabilityRefresh((version) => version + 1);
      await loadDashboard(token);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not remove override.');
    }
  };

  const handleInquiryStatus = async (id: string, status: 'new' | 'contacted' | 'resolved') => {
    if (!token) return;
    setDashError('');
    try {
      await updateAdminInquiryStatus(token, id, status);
      await loadDashboard(token);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not update inquiry.');
    }
  };

  const toggleBlockedSlot = (slotId: TimeSlotId) => {
    setRuleBlockedSlots((prev) =>
      prev.includes(slotId) ? prev.filter((id) => id !== slotId) : [...prev, slotId]
    );
  };

  if (authLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#FFFDF5] px-5 pt-24">
        <p className="text-sm text-[#49382C]/80">Checking staff access...</p>
      </main>
    );
  }

  if (!token) {
    return (
      <main className="min-h-[82vh] bg-woven-leaf px-5 pt-32 pb-20">
        <div className="mx-auto max-w-md rounded-lg border border-[#244C3A]/15 bg-[#FFFDF5] p-8">
          <div className="mb-6 flex items-center gap-3 text-[#244C3A]">
            <Lock className="h-5 w-5 text-[#6F9674]" />
            <h1 className="font-display text-3xl font-semibold">
              {configured ? 'Staff Sign In' : 'First-Time Staff Setup'}
            </h1>
          </div>

          {!configured ? (
            <>
              <p className="text-sm leading-relaxed text-[#49382C]/85">
                Claim staff access for Senthur Events by choosing a password (minimum 8
                characters). Once claimed, this setup locks permanently. You can also override
                it anytime using the <code>ADMIN_PASSCODE</code> server secret.
              </p>
              <form onSubmit={handleSetupSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="setup-pass"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    New Staff Password
                  </label>
                  <input
                    id="setup-pass"
                    type="password"
                    minLength={8}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3.5 text-sm text-[#244C3A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="setup-confirm"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="setup-confirm"
                    type="password"
                    minLength={8}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3.5 text-sm text-[#244C3A]"
                  />
                </div>
                {authError ? (
                  <p role="alert" className="text-sm text-red-700">
                    {authError}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="min-h-12 w-full rounded-md bg-[#244C3A] px-5 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A] disabled:opacity-60"
                >
                  {authSubmitting ? 'Saving...' : 'Create Staff Access'}
                </button>
              </form>
            </>
          ) : (
            <>
              <p className="text-sm leading-relaxed text-[#49382C]/85">
                Sign in to review booking requests, confirm available dates, block unavailable
                slots, and view contact enquiries.
                {envOverride ? ' (Managed by server environment passcode.)' : ''}
              </p>
              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-pass"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Staff Password
                  </label>
                  <input
                    id="admin-pass"
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3.5 text-sm text-[#244C3A]"
                  />
                </div>
                {authError ? (
                  <p role="alert" className="text-sm text-red-700">
                    {authError}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="min-h-12 w-full rounded-md bg-[#244C3A] px-5 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A] disabled:opacity-60"
                >
                  {authSubmitting ? 'Signing In...' : 'Sign In'}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    );
  }

  const bookings = dashboard?.bookings || [];
  const filteredBookings = bookings.filter((booking) => {
    const search = bookingSearch.trim().toLowerCase();
    return (
      (statusFilter === 'all' || booking.status === statusFilter) &&
      (!bookingDateFilter || booking.eventDate === bookingDateFilter) &&
      (bookingEventFilter === 'all' || booking.eventType === bookingEventFilter) &&
      (!search ||
        [booking.fullName, booking.phone, booking.referenceCode].some((value) =>
          value.toLowerCase().includes(search)
        ))
    );
  });

  return (
    <main className="min-h-screen bg-[#FFFDF5] pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#244C3A]/12 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
              Senthur Events Staff Portal
            </p>
            <h1 className="font-display mt-1 text-4xl font-semibold text-[#244C3A]">
              Bookings &amp; Availability
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadDashboard(token)}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[#244C3A]/20 px-4 text-sm font-medium text-[#244C3A] hover:bg-[#EDF5EE]"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#244C3A] px-4 text-sm font-medium text-[#FFFDF5] hover:bg-[#1A382A]"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary Counters */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            {
              label: 'Pending Requests',
              value: bookings.filter((b) => b.status === 'pending').length,
            },
            {
              label: 'Confirmed Bookings',
              value: bookings.filter((b) => b.status === 'confirmed').length,
            },
            {
              label: 'Date Overrides',
              value: dashboard?.overrides.length || 0,
            },
            {
              label: 'New Enquiries',
              value: (dashboard?.inquiries || []).filter((i) => i.status === 'new').length,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/60 p-4"
            >
              <p className="text-xs font-medium text-[#49382C]/75">{stat.label}</p>
              <p className="font-display mt-1 text-3xl font-semibold text-[#244C3A] tabular-nums">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#244C3A]/12 pb-3">
          {(
            [
              { id: 'bookings', label: 'Booking Requests', icon: Check },
              { id: 'availability', label: 'Dates & Slot Rules', icon: CalendarCog },
              { id: 'inquiries', label: 'Contact Enquiries', icon: Mail },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#244C3A] text-[#FFFDF5]'
                    : 'text-[#49382C] hover:bg-[#EDF5EE]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {dashError ? (
          <p role="alert" className="mt-5 rounded-md bg-red-50 px-4 py-3 text-sm text-red-800">
            {dashError}
          </p>
        ) : null}
        {dashMessage ? (
          <p className="mt-5 rounded-md bg-[#EDF5EE] px-4 py-3 text-sm text-[#244C3A]">
            {dashMessage}
          </p>
        ) : null}

        {/* Bookings Tab */}
        {activeTab === 'bookings' ? (
          <div className="mt-6">
            <div className="mb-4 grid gap-3 sm:grid-cols-3">
              <input
                type="search"
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
                placeholder="Search name, phone, or reference"
                aria-label="Search bookings"
                className="min-h-11 rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm text-[#244C3A]"
              />
              <input
                type="date"
                value={bookingDateFilter}
                onChange={(e) => setBookingDateFilter(e.target.value)}
                aria-label="Filter bookings by event date"
                className="min-h-11 rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm text-[#244C3A]"
              />
              <select
                value={bookingEventFilter}
                onChange={(e) =>
                  setBookingEventFilter(e.target.value === 'all' ? 'all' : (e.target.value as EventType))
                }
                aria-label="Filter bookings by event type"
                className="min-h-11 rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm text-[#244C3A]"
              >
                <option value="all">All event types</option>
                {EVENT_TYPES.map((eventType) => (
                  <option key={eventType} value={eventType}>
                    {eventType}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {(['all', 'pending', 'confirmed', 'rejected', 'cancelled', 'unavailable'] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                      statusFilter === st
                        ? 'bg-[#C8E6C9] text-[#244C3A]'
                        : 'border border-[#244C3A]/15 text-[#49382C] hover:bg-[#EDF5EE]'
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>

            {filteredBookings.length === 0 ? (
              <div className="rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/40 p-10 text-center text-sm text-[#49382C]/80">
                No booking requests match this filter yet.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-lg border border-[#244C3A]/12 bg-[#FFFDF5] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#6F9674] tabular-nums">
                          {b.referenceCode} · {b.eventType} · {b.eventDate} · {b.timeSlot}
                        </p>
                        <h3 className="font-display mt-1 text-2xl font-semibold text-[#244C3A]">
                          {b.fullName}
                        </h3>
                        <p className="mt-1 text-sm text-[#49382C] tabular-nums">
                          {b.phone}
                          {b.email ? ` · ${b.email}` : ''} · {b.guestCount} guests
                        </p>
                        <p className="mt-1 text-sm text-[#49382C]/85">
                          Venue: {b.venue}
                          {b.alternativeDate ? ` (Alt date: ${b.alternativeDate})` : ''}
                        </p>
                        {b.decorationRequirements ? (
                          <p className="mt-2 text-xs text-[#49382C]/80">
                            Decor: {b.decorationRequirements}
                          </p>
                        ) : null}
                        {b.message ? (
                          <p className="mt-1 text-xs text-[#49382C]/80">
                            Note: {b.message}
                          </p>
                        ) : null}
                        {dashboard?.bookingHistory.some((entry) => entry.bookingId === b.id) ? (
                          <div className="mt-3 border-t border-[#244C3A]/10 pt-2 text-xs text-[#49382C]/75">
                            <span className="font-medium">Status history: </span>
                            {dashboard.bookingHistory
                              .filter((entry) => entry.bookingId === b.id)
                              .sort((a, b) => a.changedAt.localeCompare(b.changedAt))
                              .map((entry) => `${entry.toStatus} · ${new Date(entry.changedAt).toLocaleString()}`)
                              .join(' → ')}
                          </div>
                        ) : null}
                      </div>

                      <div className="flex flex-col items-end gap-3">
                        <span className="text-xs font-semibold tracking-wider uppercase text-[#244C3A]">
                          {b.status}
                        </span>
                        <div className="flex flex-wrap justify-end gap-2">
                          {b.status === 'pending' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => void handleBookingStatus(b.id, 'confirmed')}
                                className="rounded-md bg-[#244C3A] px-3.5 py-1.5 text-xs font-medium text-[#FFFDF5] hover:bg-[#1A382A]"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleBookingStatus(b.id, 'rejected')}
                                className="rounded-md border border-red-200 px-3.5 py-1.5 text-xs font-medium text-red-800 hover:bg-red-50"
                              >
                                Reject
                              </button>
                            </>
                          ) : null}
                          {b.status === 'pending' || b.status === 'confirmed' ? (
                            <button
                              type="button"
                              onClick={() => void handleBookingStatus(b.id, 'cancelled')}
                              className="rounded-md border border-red-200 px-3.5 py-1.5 text-xs font-medium text-red-800 hover:bg-red-50"
                            >
                              Cancel
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* Availability & Slot Rules Tab */}
        {activeTab === 'availability' ? (
          <>
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <AvailabilityCalendar
                  monthKey={availabilityMonth}
                  days={availabilityDays}
                  selectedDate={availabilitySelectedDate}
                  loading={availabilityLoading}
                  onChangeMonth={setAvailabilityMonth}
                  onSelectDate={setAvailabilitySelectedDate}
                />
              </div>
              <div className="rounded-lg border border-[#244C3A]/12 bg-[#EDF5EE]/55 p-6 lg:col-span-6">
                <h2 className="font-display text-2xl font-semibold text-[#244C3A]">
                  Slot Availability · {availabilitySelectedDate}
                </h2>
                {availabilityError ? (
                  <p role="alert" className="mt-3 text-sm text-red-800">
                    {availabilityError}
                  </p>
                ) : null}
                <div className="mt-5 space-y-3">
                  {availabilityDetail?.slots.map((slot) => (
                    <div
                      key={slot.slotId}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#244C3A]/10 bg-[#FFFDF5] p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#244C3A]">{slot.label}</p>
                        <p className="mt-1 text-xs text-[#49382C]/75">{slot.timeRange}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold uppercase text-[#244C3A]">
                          {slot.status}
                        </p>
                        <p className="mt-1 text-xs text-[#49382C]/75">
                          {slot.bookedCount} booked · {slot.pendingCount} pending · capacity {slot.capacity}
                        </p>
                      </div>
                    </div>
                  ))}
                  {!availabilityDetail && !availabilityError ? (
                    <p className="text-sm text-[#49382C]/75">Loading date availability...</p>
                  ) : null}
                </div>
              </div>
            </div>
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Global Default Settings */}
            <form
              onSubmit={handleSaveGlobalConfig}
              className="rounded-lg border border-[#244C3A]/12 bg-[#EDF5EE]/55 p-6 lg:col-span-5"
            >
              <h2 className="font-display text-2xl font-semibold text-[#244C3A]">
                Default Daily Rules
              </h2>
              <p className="mt-1 text-xs text-[#49382C]/80">
                Applies to every date unless a specific override is configured.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="cfg-mode"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Booking Mode
                  </label>
                  <select
                    id="cfg-mode"
                    value={defaultMode}
                    onChange={(e) => setDefaultMode(e.target.value as BookingMode)}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm text-[#244C3A]"
                  >
                    <option value="multi_slot">Multi-slot (separate Morning / Midday / Evening)</option>
                    <option value="exclusive">Exclusive (one confirmed event per day)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cfg-capacity"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Capacity per Slot (1–5)
                  </label>
                  <input
                    id="cfg-capacity"
                    type="number"
                    min={1}
                    max={5}
                    value={defaultCapacity}
                    onChange={(e) => setDefaultCapacity(Number(e.target.value))}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm text-[#244C3A] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-pending-expiry"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Pending Reservation Expiry (minutes)
                  </label>
                  <input
                    id="cfg-pending-expiry"
                    type="number"
                    min={1}
                    max={1440}
                    value={pendingReservationMinutes}
                    onChange={(e) => setPendingReservationMinutes(Number(e.target.value))}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm text-[#244C3A] tabular-nums"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-11 rounded-md bg-[#244C3A] px-5 text-sm font-medium text-[#FFFDF5] hover:bg-[#1A382A]"
                >
                  Save Default Rules
                </button>
              </div>
            </form>

            {/* Date Override Editor */}
            <form
              onSubmit={handleSaveDateOverride}
              className="rounded-lg border border-[#244C3A]/12 bg-[#FFFDF5] p-6 lg:col-span-7"
            >
              <h2 className="font-display text-2xl font-semibold text-[#244C3A]">
                Block or Customise a Specific Date
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="ov-date"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Date
                  </label>
                  <input
                    id="ov-date"
                    type="date"
                    required
                    value={ruleDate}
                    onChange={(e) => setRuleDate(e.target.value)}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3 text-sm text-[#244C3A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ov-mode"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Mode
                  </label>
                  <select
                    id="ov-mode"
                    value={ruleMode}
                    onChange={(e) => setRuleMode(e.target.value as BookingMode)}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3 text-sm text-[#244C3A]"
                  >
                    <option value="multi_slot">Multi-slot</option>
                    <option value="exclusive">Exclusive</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="ov-cap"
                    className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                  >
                    Capacity
                  </label>
                  <input
                    id="ov-cap"
                    type="number"
                    min={1}
                    max={5}
                    value={ruleCapacity}
                    onChange={(e) => setRuleCapacity(Number(e.target.value))}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3 text-sm text-[#244C3A] tabular-nums"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#244C3A]">
                  <input
                    type="checkbox"
                    checked={ruleBlocked}
                    onChange={(e) => setRuleBlocked(e.target.checked)}
                    className="h-4 w-4 accent-[#244C3A]"
                  />
                  Block entire day as unavailable
                </label>
              </div>

              {!ruleBlocked ? (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-medium text-[#244C3A]">
                    Block individual slots
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = ruleBlockedSlots.includes(slot.id);
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => toggleBlockedSlot(slot.id)}
                          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#244C3A] text-[#FFFDF5]'
                              : 'border border-[#244C3A]/20 text-[#49382C] hover:bg-[#EDF5EE]'
                          }`}
                        >
                          {slot.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <div className="mt-4">
                <label
                  htmlFor="ov-note"
                  className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                >
                  Public Note (optional)
                </label>
                <input
                  id="ov-note"
                  type="text"
                  value={ruleNote}
                  onChange={(e) => setRuleNote(e.target.value)}
                  placeholder="E.g. Reserved for muhurtham setup"
                  className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3 text-sm text-[#244C3A]"
                />
              </div>

              <button
                type="submit"
                className="mt-5 min-h-11 rounded-md bg-[#244C3A] px-5 text-sm font-medium text-[#FFFDF5] hover:bg-[#1A382A]"
              >
                Save Date Rule
              </button>
            </form>

            <form
              onSubmit={handleSaveSlotSettings}
              className="rounded-lg border border-[#244C3A]/12 bg-[#FFFDF5] p-6 lg:col-span-12"
            >
              <h2 className="font-display text-2xl font-semibold text-[#244C3A]">
                Event Slot Labels &amp; Timings
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {slotSettings.map((slot) => (
                  <div key={slot.id} className="rounded-md border border-[#244C3A]/10 p-4">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#6F9674]">
                      {slot.id.replace('_', ' ')}
                    </p>
                    <label
                      htmlFor={`slot-label-${slot.id}`}
                      className="mb-1.5 block text-xs font-medium text-[#244C3A]"
                    >
                      Slot label
                    </label>
                    <input
                      id={`slot-label-${slot.id}`}
                      type="text"
                      required
                      maxLength={80}
                      value={slot.label}
                      onChange={(e) =>
                        setSlotSettings((current) =>
                          current.map((item) =>
                            item.id === slot.id ? { ...item, label: e.target.value } : item
                          )
                        )
                      }
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3 text-sm text-[#244C3A]"
                    />
                    <label
                      htmlFor={`slot-time-${slot.id}`}
                      className="mb-1.5 mt-3 block text-xs font-medium text-[#244C3A]"
                    >
                      Time range
                    </label>
                    <input
                      id={`slot-time-${slot.id}`}
                      type="text"
                      required
                      maxLength={80}
                      value={slot.timeRange}
                      onChange={(e) =>
                        setSlotSettings((current) =>
                          current.map((item) =>
                            item.id === slot.id ? { ...item, timeRange: e.target.value } : item
                          )
                        )
                      }
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 px-3 text-sm text-[#244C3A]"
                    />
                  </div>
                ))}
              </div>
              <button
                type="submit"
                className="mt-5 min-h-11 rounded-md bg-[#244C3A] px-5 text-sm font-medium text-[#FFFDF5] hover:bg-[#1A382A]"
              >
                Save Slot Settings
              </button>
            </form>

            {/* Saved Overrides Table */}
            <div className="lg:col-span-12">
              <h3 className="font-display text-2xl font-semibold text-[#244C3A]">
                Active Date Overrides
              </h3>
              {(dashboard?.overrides.length || 0) === 0 ? (
                <p className="mt-2 text-sm text-[#49382C]/75">
                  No date-specific overrides set. All dates follow default rules.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto rounded-lg border border-[#244C3A]/12">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="bg-[#EDF5EE] text-xs uppercase tracking-wider text-[#244C3A]">
                      <tr>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Mode</th>
                        <th className="px-4 py-3 font-medium">Capacity</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium">Note</th>
                        <th className="px-4 py-3 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#244C3A]/10 bg-[#FFFDF5]">
                      {dashboard?.overrides.map((ov) => (
                        <tr key={ov.date}>
                          <td className="px-4 py-3 font-medium text-[#244C3A] tabular-nums">
                            {ov.date}
                          </td>
                          <td className="px-4 py-3 capitalize">{ov.mode.replace('_', ' ')}</td>
                          <td className="px-4 py-3 tabular-nums">{ov.capacity}</td>
                          <td className="px-4 py-3">
                            {ov.isBlocked
                              ? 'Full Day Blocked'
                              : ov.blockedSlots.length > 0
                              ? `Blocked: ${ov.blockedSlots.join(', ')}`
                              : 'Open'}
                          </td>
                          <td className="px-4 py-3 text-xs text-[#49382C]/80">
                            {ov.publicNote || '—'}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => void handleDeleteOverride(ov.date)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Clear
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            </div>
          </>
        ) : null}

        {/* Enquiries Tab */}
        {activeTab === 'inquiries' ? (
          <div className="mt-6 space-y-4">
            {(dashboard?.inquiries.length || 0) === 0 ? (
              <div className="rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/40 p-10 text-center text-sm text-[#49382C]/80">
                No contact enquiries received yet.
              </div>
            ) : (
              dashboard?.inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-lg border border-[#244C3A]/12 bg-[#FFFDF5] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#6F9674] tabular-nums">
                        {inq.referenceCode} · {inq.eventType}
                        {inq.eventDate ? ` · ${inq.eventDate}` : ''}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-[#244C3A]">
                        {inq.fullName}
                      </h3>
                      <p className="mt-1 text-sm text-[#49382C] tabular-nums">
                        {inq.phone} · {inq.email}
                      </p>
                      {inq.venue ? (
                        <p className="mt-1 text-xs text-[#49382C]/80">Venue: {inq.venue}</p>
                      ) : null}
                      <p className="mt-3 text-sm leading-relaxed text-[#49382C]">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#244C3A]">
                        {inq.status}
                      </span>
                      <div className="flex gap-2">
                        {(['new', 'contacted', 'resolved'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => void handleInquiryStatus(inq.id, st)}
                            className={`rounded-md px-3 py-1 text-xs font-medium capitalize ${
                              inq.status === st
                                ? 'bg-[#244C3A] text-[#FFFDF5]'
                                : 'border border-[#244C3A]/20 text-[#49382C] hover:bg-[#EDF5EE]'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : null}
      </div>
    </main>
  );
}
