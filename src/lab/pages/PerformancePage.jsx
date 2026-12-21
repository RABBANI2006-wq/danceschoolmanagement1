import { lazy, Suspense, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import {
  Alert, Box, Button, Chip, Grid, Paper, Skeleton, Stack, Typography,
} from '@mui/material';
import DemoCard from '../components/DemoCard';
import CodeBlock from '../components/CodeBlock';
import LazyImage from '../components/LazyImage';
import ErrorBoundary from '../../Components/ErrorBoundary';
import { AppError, NetworkError, NotFoundError, ValidationError, toUserMessage, withRetry } from '../../utils/errors';
import { leakTracker } from '../../utils/leakTracker';
import studio from '../../Assets/Images/studio.jpg';
import hero from '../../Assets/Images/hero.jpg';
import hero2 from '../../Assets/Images/hero2.jpg';
import hero3 from '../../Assets/Images/hero3.jpg';
import bollywood from '../../Assets/Images/bollywood.jpg';
import hiphop from '../../Assets/Images/hiphop.jpg';
import kathak from '../../Assets/Images/kathak.jpg';
import contemporary from '../../Assets/Images/contemporary.jpg';

// Code splitting: this import() becomes a separate JS file fetched on demand.
const HeavyChart = lazy(() => import('../components/HeavyChart'));

/* ------------------------------- Custom error handling ------------------------------- */
const errorCode = `class AppError extends Error {
  constructor(message, { code, status } = {}) {
    super(message);
    this.name = this.constructor.name;
    this.code = code; this.status = status;
  }
}
class NetworkError    extends AppError { /* code: 'NETWORK_ERROR',    status: 503 */ }
class ValidationError extends AppError { /* code: 'VALIDATION_ERROR', status: 422 */ }

try { await api.enroll(data); }
catch (err) {
  if (err instanceof ValidationError) highlightFields(err.fields);
  else if (err instanceof NetworkError) offerRetry();
  else reportToSentry(err);                 // unknown → log it
  toast(toUserMessage(err));                // friendly text, never raw stack traces
}`;

const scenarios = [
  { label: 'Network error', make: () => new NetworkError() },
  { label: 'Validation error', make: () => new ValidationError('Invalid form', { email: 'required', phone: 'too short' }) },
  { label: 'Not found', make: () => new NotFoundError('Class') },
  { label: 'Unexpected bug', make: () => { try { return null.timetable; } catch (e) { return e; } } },
];

function Bomb() {
  const [armed, setArmed] = useState(false);
  if (armed) throw new Error('Render failed: timetable data was undefined');
  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <Chip color="success" label="Widget healthy" />
      <Button size="small" color="error" variant="outlined" onClick={() => setArmed(true)}>Crash this widget</Button>
    </Stack>
  );
}

function ErrorDemo() {
  const [caught, setCaught] = useState(null);
  const [retryLog, setRetryLog] = useState([]);
  const [retrying, setRetrying] = useState(false);

  const trigger = async (make) => {
    try {
      await Promise.reject(make()); // async failure → handled with try/catch
    } catch (err) {
      setCaught(err);
    }
  };

  const retryDemo = async () => {
    setRetryLog([]);
    setRetrying(true);
    let calls = 0;
    try {
      await withRetry(
        async () => {
          calls += 1;
          if (calls < 3) throw new NetworkError(`Attempt ${calls} failed`);
          return 'ok';
        },
        { retries: 3, delayMs: 400, onRetry: (e, n) => setRetryLog((l) => [...l, `${e.message}, retry #${n} scheduled`]) }
      );
      setRetryLog((l) => [...l, `Attempt ${calls} succeeded ✔`]);
    } finally {
      setRetrying(false);
    }
  };

  return (
    <DemoCard title="Custom error handling" tag="Error classes · boundaries · retry" description="Typed errors let the UI react to what went wrong. Error boundaries contain render crashes. Retry with back-off smooths over flaky networks.">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography fontWeight={700} gutterBottom>1 · Typed errors in async code</Typography>
          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
            {scenarios.map((s) => <Button key={s.label} size="small" variant="outlined" onClick={() => trigger(s.make)}>{s.label}</Button>)}
          </Stack>
          <Paper variant="outlined" sx={{ p: 2, minHeight: 110, bgcolor: '#faf7fb' }}>
            {!caught && <Typography color="text.secondary">Trigger an error to see how it is classified.</Typography>}
            {caught && (
              <Stack spacing={0.8}>
                <Stack direction="row" gap={1} flexWrap="wrap">
                  <Chip size="small" color="error" label={caught.name} />
                  {caught instanceof AppError && <Chip size="small" label={`code: ${caught.code}`} />}
                  {caught instanceof AppError && <Chip size="small" label={`status: ${caught.status}`} />}
                </Stack>
                <Typography><b>User sees:</b> {toUserMessage(caught)}</Typography>
                <Typography variant="body2" color="text.secondary"><b>Logged:</b> {caught.message}</Typography>
              </Stack>
            )}
          </Paper>

          <Typography fontWeight={700} sx={{ mt: 3 }} gutterBottom>2 · Retry with back-off</Typography>
          <Button size="small" variant="contained" onClick={retryDemo} disabled={retrying}>Run flaky request</Button>
          <Box sx={{ mt: 1.5, minHeight: 60 }}>
            {retryLog.map((l, i) => <Typography key={i} variant="body2" color="text.secondary">• {l}</Typography>)}
          </Box>

          <Typography fontWeight={700} sx={{ mt: 2 }} gutterBottom>3 · Error boundary</Typography>
          <ErrorBoundary title="Widget crashed, but the page is fine">
            <Bomb />
          </ErrorBoundary>
          <Typography variant="caption" color="text.secondary">
            In development, Create React App also shows a red overlay for caught render errors. Press Esc to dismiss it. Production builds show only the fallback.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}><CodeBlock title="utils/errors.js" code={errorCode} /></Grid>
      </Grid>
    </DemoCard>
  );
}

/* --------------------------------- Lazy loading / splitting --------------------------------- */
const splitCode = `// Route-level code splitting (see Routers/AppRoutes.jsx)
const LabLayout = lazy(() => import('../lab/components/LabLayout'));

// Component-level: downloaded only when rendered
const HeavyChart = lazy(() => import('../components/HeavyChart'));

<Suspense fallback={<Skeleton />}>
  {show && <HeavyChart />}
</Suspense>

// Images: IntersectionObserver sets src when scrolled into view
<img loading="lazy" src={src} alt="" />`;

const photos = [studio, hero, hero2, hero3, bollywood, hiphop, kathak, contemporary];

function LazyDemo() {
  const [showChart, setShowChart] = useState(false);
  const [loadedImgs, setLoadedImgs] = useState(0);
  const onImgStart = useCallback(() => setLoadedImgs((n) => n + 1), []);

  return (
    <DemoCard title="Lazy loading & code splitting" tag="React.lazy · Suspense · IntersectionObserver" description="Ship less JavaScript up front. The chart below is a separate chunk, and the photos only download when you scroll to them.">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography fontWeight={700} gutterBottom>Component chunk</Typography>
          <Button variant={showChart ? 'outlined' : 'contained'} size="small" onClick={() => setShowChart((v) => !v)}>
            {showChart ? 'Hide chart' : 'Load chart on demand'}
          </Button>
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
            Open DevTools → Network and click the button: a new .chunk.js file appears.
          </Typography>
          <Box sx={{ mt: 2, minHeight: 200 }}>
            {showChart && (
              <Suspense fallback={<Skeleton variant="rounded" height={200} />}>
                <HeavyChart />
              </Suspense>
            )}
          </Box>

          <Typography component="div" fontWeight={700} sx={{ mt: 3 }} gutterBottom>
            Lazy images <Chip size="small" sx={{ ml: 1 }} color="primary" label={`${loadedImgs}/${photos.length} requested`} />
          </Typography>
          <Box sx={{ height: 260, overflowY: 'auto', border: '1px solid #eee', borderRadius: 2, p: 1.5 }}>
            <Stack spacing={1.5}>
              {photos.map((p, i) => <LazyImage key={i} src={p} alt={`Dance photo ${i + 1}`} height={180} onLoadStart={onImgStart} />)}
            </Stack>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}><CodeBlock title="lazy.jsx" code={splitCode} /></Grid>
      </Grid>
    </DemoCard>
  );
}

/* ------------------------------------ Memoization ------------------------------------ */
function slowSum(n) {
  let s = 0;
  for (let i = 0; i < n; i += 1) s += Math.sqrt(i);
  return s;
}
const N = 6_000_000;

function Plain() {
  const [clicks, setClicks] = useState(0);
  const t0 = performance.now();
  const value = slowSum(N); // recomputed on EVERY render
  const ms = performance.now() - t0;
  return <PerfBox title="Without useMemo" clicks={clicks} onClick={() => setClicks((c) => c + 1)} ms={ms} value={value} />;
}

function Memoized() {
  const [clicks, setClicks] = useState(0);
  const t0 = performance.now();
  const value = useMemo(() => slowSum(N), []); // computed once
  const ms = performance.now() - t0;
  return <PerfBox title="With useMemo" clicks={clicks} onClick={() => setClicks((c) => c + 1)} ms={ms} value={value} good />;
}

function PerfBox({ title, clicks, onClick, ms, value, good }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
      <Typography fontWeight={800}>{title}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>Result: {Math.round(value).toLocaleString()}</Typography>
      <Button size="small" variant="outlined" onClick={onClick}>Re-render ({clicks})</Button>
      <Chip sx={{ ml: 1.5 }} color={good ? 'success' : 'warning'} label={`render computed in ${ms.toFixed(1)} ms`} />
    </Paper>
  );
}

const memoCode = `// Re-renders caused by unrelated state shouldn't redo expensive work
const total = useMemo(() => slowSum(6_000_000), []);

// Same idea for functions and components
const onSelect = useCallback((id) => setSelected(id), []);
const Row = React.memo(function Row({ item, onSelect }) { /* … */ });`;

function MemoDemo() {
  return (
    <DemoCard title="Performance optimisation" tag="useMemo · useCallback · React.memo" description="Both boxes do the same 6-million-step calculation. Click “Re-render” on each and compare the time spent in render.">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Stack spacing={2}><Plain /><Memoized /></Stack>
        </Grid>
        <Grid item xs={12} md={6}><CodeBlock title="memoization.jsx" code={memoCode} /></Grid>
      </Grid>
    </DemoCard>
  );
}

/* ------------------------------------ Memory leaks ------------------------------------ */
function LeakyTicker() {
  const [n, setN] = useState(0);
  useEffect(() => {
    leakTracker.setInterval(() => setN((x) => x + 1), 1000); // ❌ never cleared
  }, []);
  return <Chip color="error" label={`Leaky ticker: ${n}s`} />;
}

function CleanTicker() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const stop = leakTracker.setInterval(() => setN((x) => x + 1), 1000);
    return stop; // ✅ cleanup runs on unmount
  }, []);
  return <Chip color="success" label={`Clean ticker: ${n}s`} />;
}

const leakCode = `// ❌ Leak: interval keeps running (and calling setState) after unmount
useEffect(() => {
  setInterval(tick, 1000);
}, []);

// ✅ Fix: return a cleanup function
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);

// Common leak sources: timers, addEventListener, subscriptions,
// WebSockets, un-aborted fetch(). Always clean up what you start.`;

function LeakDemo() {
  const [showLeaky, setShowLeaky] = useState(false);
  const [showClean, setShowClean] = useState(false);
  const active = useSyncExternalStore(leakTracker.subscribe, leakTracker.getSnapshot);

  return (
    <DemoCard title="Memory leak basics" tag="useEffect cleanup" description="Mount and unmount each ticker. The counter shows timers still alive in the background. A healthy component brings it back down.">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Stack direction="row" spacing={1.5} sx={{ mb: 2 }} flexWrap="wrap" useFlexGap>
            <Button size="small" variant="outlined" color="error" onClick={() => setShowLeaky((v) => !v)}>{showLeaky ? 'Unmount' : 'Mount'} leaky</Button>
            <Button size="small" variant="outlined" color="success" onClick={() => setShowClean((v) => !v)}>{showClean ? 'Unmount' : 'Mount'} clean</Button>
            <Button size="small" onClick={leakTracker.reset}>Reset counter</Button>
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ minHeight: 36 }}>
            {showLeaky && <LeakyTicker />}
            {showClean && <CleanTicker />}
          </Stack>
          <Alert severity={active > 0 && !showLeaky && !showClean ? 'error' : 'info'} sx={{ mt: 2 }}>
            Timers alive in the background: <b>{active}</b>
            {active > 0 && !showLeaky && !showClean && ' – nothing is mounted, so these are leaks!'}
          </Alert>
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
            In development, React StrictMode mounts effects twice on purpose, so a leaky component shows up as 2. That is exactly how StrictMode helps you catch these bugs.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}><CodeBlock title="cleanup.jsx" code={leakCode} /></Grid>
      </Grid>
    </DemoCard>
  );
}

/* -------------------------------------- Page -------------------------------------- */
export default function PerformancePage() {
  return (
    <>
      <Typography variant="h4" gutterBottom>Error handling & performance</Typography>
      <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 760 }}>
        Production apps fail and slow down. These demos show how to handle failures gracefully and keep the UI fast.
      </Typography>
      <Stack spacing={4}>
        <ErrorDemo />
        <LazyDemo />
        <MemoDemo />
        <LeakDemo />
      </Stack>
    </>
  );
}
