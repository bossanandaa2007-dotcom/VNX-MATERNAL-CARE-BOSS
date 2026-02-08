import { useEffect, useMemo, useRef, useState } from 'react';
import { Baby, Calendar, Heart, Bell, Sparkles, Search } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { mockPatients, getBabyDevelopment } from '@/data/mockData';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { fetchResources, refreshNotifications, NotificationItem, ResourceLink, WeatherSummary } from '@/lib/notifications';

export function PatientDashboard() {
  const { user } = useAuth();
  // Using first patient as demo patient data
  const patient = mockPatients[0];
  const gestationalWeek = patient.gestationalWeek;
  const gestationalDay = 2;
  const progressPercent = (gestationalWeek / 40) * 100;
  const dueDate = new Date(patient.pregnancyStartDate);
  dueDate.setDate(dueDate.getDate() + 280);

  const reminders = [
    { icon: 'Pill', text: 'Take prenatal vitamins', time: 'Daily' },
    { icon: 'Calendar', text: 'Next ultrasound appointment', time: 'Dec 28' },
    { icon: 'Walk', text: '30 min walk completed', time: 'Today' },
    { icon: 'Water', text: 'Stay hydrated - 8 glasses', time: 'Daily goal' },
  ];

  const [city, setCity] = useState(() => localStorage.getItem('vnx_city') || 'Chennai');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [summary, setSummary] = useState<WeatherSummary | null>(null);
  const [resources, setResources] = useState<ResourceLink[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [lastUpdatedAt, setLastUpdatedAt] = useState<number | null>(null);
  const [secondsToNext, setSecondsToNext] = useState(0);
  const [lastManualRefreshAt, setLastManualRefreshAt] = useState<number | null>(null);
  const [now, setNow] = useState<Date>(new Date());
  const notificationsRef = useRef<HTMLDivElement>(null);

  const refreshIntervalMs = 10 * 60 * 1000;
  const cities = [
    'Chennai',
    'Bengaluru',
    'Mumbai',
    'Delhi',
    'Kolkata',
    'Hyderabad',
    'Pune',
    'Ahmedabad',
    'Jaipur',
    'Lucknow',
    'Kochi',
    'Coimbatore',
  ];

  const filteredNotifications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const positiveOnly = notifications.filter((n) => n.severity === 'info');
    if (!q) return positiveOnly;
    return positiveOnly.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.message.toLowerCase().includes(q) ||
        n.city.toLowerCase().includes(q)
    );
  }, [notifications, searchQuery]);

  const loadNotifications = async (nextCity: string) => {
    if (!user?.id) return;
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await refreshNotifications(user.id, nextCity);
      const onlyCity = data.notifications.filter(
        (n) => n.city?.toLowerCase() === data.city.toLowerCase()
      );
      setNotifications(onlyCity);
      setSummary(data.summary);
      setLastUpdatedAt(Date.now());
    } catch (err) {
      console.error('Notification refresh error:', err);
      setErrorMessage('Unable to fetch weather updates. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications(city);
    const id = setInterval(() => loadNotifications(city), refreshIntervalMs);
    return () => clearInterval(id);
  }, [city, user?.id]);

  useEffect(() => {
    fetchResources()
      .then(setResources)
      .catch((err) => console.error('Resources error:', err));
  }, []);


  useEffect(() => {
    const clock = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (!lastUpdatedAt) return setSecondsToNext(0);
      const elapsed = Date.now() - lastUpdatedAt;
      const remaining = Math.max(refreshIntervalMs - elapsed, 0);
      setSecondsToNext(Math.ceil(remaining / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [lastUpdatedAt]);

  const formatSeconds = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const latest = notifications[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">
            Hello, {patient.name.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground">
            Here's your pregnancy journey at a glance
          </p>
        </div>
        <div className="rounded-xl border bg-background px-4 py-2 text-right">
          <p className="text-xs text-muted-foreground">
            {now.toLocaleDateString('en-IN', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
          <p className="text-lg font-semibold text-foreground">
            {now.toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </p>
          <p className="text-xs text-muted-foreground">
            {summary ? `${city} · ${summary.temp} C` : `${city} · --`}
          </p>
        </div>
      </div>

      {/* Real-time notification bar */}
      <Card className="border-none bg-gradient-to-r from-accent/40 via-background to-primary/10">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Real-time Update - {city}</p>
                <p className="text-xs text-muted-foreground">
                  {summary
                    ? `${summary.condition} - ${summary.temp}C - Humidity ${summary.humidity}%`
                    : 'Fetching weather updates...'}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {lastUpdatedAt
                    ? `Last updated ${Math.floor(
                        (Date.now() - lastUpdatedAt) / 60000
                      )} min ago · Next in ${formatSeconds(secondsToNext)}`
                    : 'Waiting for first update...'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                value={city}
                onChange={(e) => {
                  const v = e.target.value;
                  setCity(v);
                  localStorage.setItem('vnx_city', v);
                }}
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <button
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                onClick={() => notificationsRef.current?.scrollIntoView({ behavior: 'smooth' })}
              >
                View notifications
              </button>
              <button
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                onClick={() => {
                  const now = Date.now();
                  if (lastManualRefreshAt && now - lastManualRefreshAt < 60_000) return;
                  setLastManualRefreshAt(now);
                  loadNotifications(city);
                }}
              >
                Refresh now
              </button>
            </div>
          </div>
          {latest && latest.severity === 'info' && (
            <div className="mt-3 rounded-xl border bg-background/70 px-4 py-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-medium text-foreground">{latest.title}</span>
                  <span className="text-muted-foreground"> - {latest.message}</span>
                </div>
                {latest.url && (
                  <a
                    className="shrink-0 rounded-lg border border-border bg-background px-3 py-1 text-xs text-primary"
                    href={latest.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open
                  </a>
                )}
              </div>
            </div>
          )}
          {resources.length > 0 && (
            <div className="mt-3 grid gap-2">
              <p className="text-xs text-muted-foreground">Important links</p>
              <div className="flex flex-wrap gap-2">
                {resources.slice(0, 3).map((r) => (
                  <a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border bg-background px-3 py-1 text-xs text-foreground hover:border-primary/40"
                    title={r.updatedAt ? `Updated: ${new Date(r.updatedAt).toLocaleString()}` : 'Latest update'}
                  >
                    {r.title}
                  </a>
                ))}
              </div>
            </div>
          )}
          {errorMessage && (
            <p className="mt-2 text-xs text-red-500">{errorMessage}</p>
          )}
          {isLoading && (
            <p className="mt-2 text-xs text-muted-foreground">Refreshing updates...</p>
          )}
        </CardContent>
      </Card>

      {/* Pregnancy Progress Card */}
      <Card className="overflow-hidden border-none bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 animate-fade-in">
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20">
                  <Baby className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Progress</p>
                  <p className="text-3xl font-bold text-foreground">
                    Week {gestationalWeek}, Day {gestationalDay}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pregnancy Progress</span>
                  <span className="font-medium text-primary">{Math.round(progressPercent)}%</span>
                </div>
                <Progress value={progressPercent} className="h-3 rounded-full" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Conception</span>
                  <span>Due: {dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </div>

            {/* Baby Size */}
            <div className="flex items-center justify-center md:w-48">
              <div className="text-center p-6 rounded-2xl bg-background/60">
                <p className="text-4xl mb-2">Corn</p>
                <p className="text-sm font-medium text-foreground">Size of an ear of corn</p>
                <p className="text-xs text-muted-foreground">~30 cm long</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Days Until Due"
          value={Math.max(
            1,
            Math.round((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
          )}
          subtitle="Stay positive!"
          icon={<Calendar className="h-6 w-6" />}
          variant="primary"
        />
        <StatCard
          title="Week Milestone"
          value="Third Trimester"
          subtitle={`Week ${gestationalWeek} of 40`}
          icon={<Heart className="h-6 w-6" />}
          variant="default"
        />
        <StatCard
          title="Health Score"
          value="Excellent"
          subtitle="Based on your logs"
          icon={<Sparkles className="h-6 w-6" />}
          variant="primary"
        />
      </div>

      {/* Baby Development & Reminders */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Baby Development */}
        <Card className="animate-fade-in" style={{ animationDelay: '100ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Baby className="h-5 w-5 text-primary" />
              Baby Development
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              {getBabyDevelopment(gestationalWeek)}
            </p>
            <div className="rounded-xl bg-accent/50 p-4">
              <p className="text-sm font-medium text-foreground mb-2">This Week's Highlights:</p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>- Baby can hear your voice and music</li>
                <li>- Developing regular sleep patterns</li>
                <li>- Skin becoming less translucent</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Reminders */}
        <Card className="animate-fade-in" style={{ animationDelay: '200ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell className="h-5 w-5 text-primary" />
              Health Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reminders.map((reminder, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl border bg-background p-3 transition-colors hover:bg-accent/30"
                >
                  <span className="text-2xl">{reminder.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{reminder.text}</p>
                    <p className="text-xs text-muted-foreground">{reminder.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications Sidebar */}
      <div ref={notificationsRef}>
        <Card className="animate-fade-in">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell className="h-5 w-5 text-primary" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search updates..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <div className="mt-4 space-y-3 max-h-72 overflow-auto pr-1">
              {filteredNotifications.length === 0 && (
                <div className="text-sm text-muted-foreground">No updates yet.</div>
              )}
              {filteredNotifications.map((n) => (
                <div
                  key={n._id}
                  className="rounded-xl border bg-background p-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{n.title}</p>
                    <span
                      className={`text-xs ${
                        n.severity === 'danger'
                          ? 'text-red-500'
                          : n.severity === 'warning'
                          ? 'text-orange-500'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {n.city}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{n.message}</p>
                  {n.url && (
                    <a
                      className="mt-2 inline-block text-xs text-primary underline"
                      href={n.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read official update
                    </a>
                  )}
                  <p className="text-[10px] text-muted-foreground mt-1">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reassuring Message */}
      <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-accent/20 p-6 text-center animate-fade-in" style={{ animationDelay: '300ms' }}>
        <p className="text-lg font-medium text-foreground mb-1">
          You're doing great, mom!
        </p>
        <p className="text-sm text-muted-foreground">
          Every step of this journey matters. Your baby is growing healthy and strong.
        </p>
      </div>
    </div>
  );
}
