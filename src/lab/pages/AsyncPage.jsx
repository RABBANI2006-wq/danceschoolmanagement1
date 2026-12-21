import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert, Box, Button, Chip, CircularProgress, Grid, List, ListItem, ListItemText, Paper, Stack, TextField, Typography,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import DemoCard from '../components/DemoCard';
import CodeBlock from '../components/CodeBlock';
import { searchCatalog, task } from '../../api/mockApi';
import { debounce, throttle } from '../../utils/timing';

const fmt = (ms) => `${Math.round(ms)}ms`;

/* ---------------------------------- Promise chaining ---------------------------------- */
const chainCode = `getStudent(42)
  .then((student) => getEnrollments(student.id))   // each .then returns a new promise
  .then((list)    => getSchedule(list[0]))
  .then((slot)    => console.log('Next class:', slot))
  .catch((err)    => showError(err))                // one catch handles any failure above
  .finally(()     => setLoading(false));            // always runs`;

function ChainDemo() {
  const [log, setLog] = useState([]);
  const [running, setRunning] = useState(false);
  const [failAtStep, setFailAtStep] = useState(false);

  const run = () => {
    const start = performance.now();
    const push = (text, kind = 'ok') => setLog((l) => [...l, { text, kind, at: performance.now() - start }]);
    setLog([]);
    setRunning(true);

    task('getStudent', 400)
      .then(() => { push('Loaded student #42'); return task('getEnrollments', 500); })
      .then(() => { push('Loaded 3 enrollments'); return task('getSchedule', 500, { fail: failAtStep }); })
      .then(() => push('Next class: Kathak, Saturday 10 AM'))
      .catch((err) => push(`Caught: ${err.message}`, 'error'))
      .finally(() => { push('finally: loading flag cleared', 'info'); setRunning(false); });
  };

  return (
    <DemoCard title="Promise chaining" tag="then / catch / finally" description="Each step waits for the previous one and passes its result on. A single .catch() at the end handles a failure from any step.">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
            <Button variant="contained" startIcon={running ? <CircularProgress size={16} color="inherit" /> : <PlayArrowIcon />} onClick={run} disabled={running}>Run chain</Button>
            <Button variant={failAtStep ? 'contained' : 'outlined'} color="error" onClick={() => setFailAtStep((v) => !v)} disabled={running}>
              {failAtStep ? 'Step 3 will fail' : 'Make step 3 fail'}
            </Button>
          </Stack>
          <Timeline log={log} empty="Press “Run chain” to see each step resolve in order." />
        </Grid>
        <Grid item xs={12} md={6}><CodeBlock title="chain.js" code={chainCode} /></Grid>
      </Grid>
    </DemoCard>
  );
}

function Timeline({ log, empty }) {
  return (
    <Paper variant="outlined" sx={{ p: 1, minHeight: 150, bgcolor: '#faf7fb' }}>
      {log.length === 0 && <Typography color="text.secondary" sx={{ p: 1.5 }}>{empty}</Typography>}
      <List dense disablePadding>
        {log.map((l, i) => (
          <ListItem key={i} secondaryAction={<Typography variant="caption" color="text.secondary">{fmt(l.at)}</Typography>}>
            <ListItemText
              primary={l.text}
              primaryTypographyProps={{ color: l.kind === 'error' ? 'error' : l.kind === 'info' ? 'text.secondary' : 'text.primary', fontWeight: l.kind === 'error' ? 700 : 400 }}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

/* ---------------------------------- Promise methods ---------------------------------- */
const methodsCode = `const a = fetchClasses();   // 300ms
const b = fetchTeachers();  // 700ms
const c = fetchReviews();   // 500ms, fails

await Promise.all([a, b, c]);        // rejects as soon as ANY rejects
await Promise.race([a, b, c]);       // settles with the FIRST to settle
await Promise.allSettled([a, b, c]); // waits for all; never rejects
// → [{status:'fulfilled', value}, {status:'rejected', reason}, ...]`;

function MethodsDemo() {
  const [results, setResults] = useState({});
  const [busy, setBusy] = useState(null);

  const makeTasks = () => [task('classes', 300), task('teachers', 700), task('reviews', 500, { fail: true })];

  const run = async (name) => {
    setBusy(name);
    const start = performance.now();
    let outcome;
    try {
      if (name === 'all') {
        const r = await Promise.all(makeTasks());
        outcome = { ok: true, text: `Resolved: ${r.map((x) => x.name).join(', ')}` };
      } else if (name === 'race') {
        const r = await Promise.race(makeTasks());
        outcome = { ok: true, text: `Winner: ${r.name} (first to settle)` };
      } else {
        const r = await Promise.allSettled(makeTasks());
        outcome = { ok: true, settled: r };
      }
    } catch (err) {
      outcome = { ok: false, text: `Rejected: ${err.message}` };
    }
    setResults((prev) => ({ ...prev, [name]: { ...outcome, ms: performance.now() - start } }));
    setBusy(null);
  };

  const cards = [
    { key: 'all', title: 'Promise.all()', hint: 'All or nothing. One failure rejects the whole batch immediately.' },
    { key: 'race', title: 'Promise.race()', hint: 'Settles with whichever promise finishes first. Good for timeouts.' },
    { key: 'allSettled', title: 'Promise.allSettled()', hint: 'Always waits for every promise and reports each outcome.' },
  ];

  return (
    <DemoCard title="Promise methods" tag="Concurrency" description="Three requests run in parallel: classes (300ms), teachers (700ms) and reviews (500ms, deliberately fails). See how each method treats the same inputs.">
      <Grid container spacing={2}>
        {cards.map((c) => {
          const r = results[c.key];
          return (
            <Grid item xs={12} md={4} key={c.key}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Typography fontWeight={800} sx={{ fontFamily: 'monospace' }}>{c.title}</Typography>
                <Typography variant="body2" color="text.secondary">{c.hint}</Typography>
                <Button size="small" variant="contained" onClick={() => run(c.key)} disabled={busy !== null} sx={{ alignSelf: 'flex-start' }}>
                  {busy === c.key ? 'Running…' : 'Run'}
                </Button>
                {r && (
                  <Box>
                    {r.settled ? (
                      <Stack spacing={0.5}>
                        {r.settled.map((s, i) => (
                          <Chip key={i} size="small" color={s.status === 'fulfilled' ? 'success' : 'error'} variant="outlined"
                            label={s.status === 'fulfilled' ? `✓ ${s.value.name}` : `✗ ${s.reason.message}`} sx={{ justifyContent: 'flex-start' }} />
                        ))}
                      </Stack>
                    ) : (
                      <Alert severity={r.ok ? 'success' : 'error'} sx={{ py: 0 }}>{r.text}</Alert>
                    )}
                    <Typography variant="caption" color="text.secondary">took {fmt(r.ms)}</Typography>
                  </Box>
                )}
              </Paper>
            </Grid>
          );
        })}
      </Grid>
      <Box sx={{ mt: 3 }}><CodeBlock title="promise-methods.js" code={methodsCode} /></Box>
    </DemoCard>
  );
}

/* -------------------------------------- Debounce -------------------------------------- */
const debounceCode = `export function debounce(fn, wait = 300) {
  let timer;
  const debounced = (...args) => {
    clearTimeout(timer);                       // reset the clock on every call
    timer = setTimeout(() => fn(...args), wait);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}`;

function DebounceDemo() {
  const [text, setText] = useState('');
  const [keystrokes, setKeystrokes] = useState(0);
  const [apiCalls, setApiCalls] = useState(0);
  const [results, setResults] = useState([]);

  // Create the debounced function ONCE; it must survive re-renders.
  const search = useMemo(
    () => debounce(async (q) => {
      setApiCalls((n) => n + 1);
      setResults(q.trim() ? await searchCatalog(q) : []);
    }, 500),
    []
  );
  useEffect(() => () => search.cancel(), [search]);

  const onChange = (e) => {
    setText(e.target.value);
    setKeystrokes((n) => n + 1);
    search(e.target.value);
  };

  return (
    <DemoCard title="Debouncing" tag="Search-as-you-type" description="Wait until the user stops typing before calling the API. Type “hip hop” quickly: many keystrokes, one request.">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Search classes (500ms debounce)" value={text} onChange={onChange} />
          <Stack direction="row" spacing={1.5} sx={{ my: 2 }}>
            <Chip label={`Keystrokes: ${keystrokes}`} />
            <Chip color="primary" label={`API calls: ${apiCalls}`} />
            <Button size="small" onClick={() => { setKeystrokes(0); setApiCalls(0); setText(''); setResults([]); }}>Reset</Button>
          </Stack>
          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ minHeight: 32 }}>
            {results.map((r) => <Chip key={r.id} label={r.title} color="secondary" variant="outlined" />)}
          </Stack>
        </Grid>
        <Grid item xs={12} md={6}><CodeBlock title="utils/timing.js" code={debounceCode} /></Grid>
      </Grid>
    </DemoCard>
  );
}

/* -------------------------------------- Throttle -------------------------------------- */
const throttleCode = `export function throttle(fn, limit = 1000) {
  let lastRun = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastRun >= limit) {   // only let one call through per window
      lastRun = now;
      fn(...args);
    }
  };
}`;

function ThrottleDemo() {
  const [raw, setRaw] = useState(0);
  const [handled, setHandled] = useState(0);
  const [pulse, setPulse] = useState(false);
  const pulseTimer = useRef();

  const handle = useMemo(
    () => throttle(() => {
      setHandled((n) => n + 1);
      setPulse(true);
      clearTimeout(pulseTimer.current);
      pulseTimer.current = setTimeout(() => setPulse(false), 250);
    }, 1000),
    []
  );
  useEffect(() => () => clearTimeout(pulseTimer.current), []);

  const onMove = useCallback(() => {
    setRaw((n) => n + 1);
    handle();
  }, [handle]);

  return (
    <DemoCard title="Throttling" tag="Scroll / mouse events" description="Limit how often a handler may run, no matter how often the event fires. Move your mouse over the pad: hundreds of events, one handled call per second.">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Box
            onMouseMove={onMove}
            sx={{
              height: 150, borderRadius: 3, display: 'grid', placeItems: 'center', cursor: 'crosshair', userSelect: 'none',
              color: '#fff', fontWeight: 700, transition: 'background .2s',
              background: pulse ? 'linear-gradient(120deg,#d81b60,#5e35b1)' : 'linear-gradient(120deg,#2b2342,#4a3a78)',
            }}
          >
            Move your mouse here
          </Box>
          <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
            <Chip label={`Events fired: ${raw}`} />
            <Chip color="primary" label={`Handled (1/sec): ${handled}`} />
            <Button size="small" onClick={() => { setRaw(0); setHandled(0); }}>Reset</Button>
          </Stack>
        </Grid>
        <Grid item xs={12} md={6}><CodeBlock title="utils/timing.js" code={throttleCode} /></Grid>
      </Grid>
    </DemoCard>
  );
}

/* ---------------------------------------- Page ---------------------------------------- */
export default function AsyncPage() {
  return (
    <>
      <Typography variant="h4" gutterBottom>Advanced asynchronous JavaScript</Typography>
      <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 760 }}>
        Every demo uses real timers and real promises, so the timings you see are genuine.
      </Typography>
      <Stack spacing={4}>
        <ChainDemo />
        <MethodsDemo />
        <DebounceDemo />
        <ThrottleDemo />
      </Stack>
    </>
  );
}
