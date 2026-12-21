import {
  createContext, forwardRef, memo, useCallback, useContext, useDeferredValue, useEffect, useId, useImperativeHandle,
  useInsertionEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore, useTransition,
} from 'react';
import { Box, Button, Chip, Grid, Paper, Slider, Stack, TextField, Typography } from '@mui/material';
import useDebounce from '../../hooks/useDebounce';
import useLocalStorage from '../../hooks/useLocalStorage';
import CodeBlock from '../components/CodeBlock';

/* Shared card shell ---------------------------------------------------------------- */
const tagColors = { Basic: 'primary', Additional: 'secondary', Performance: 'success', Library: 'warning', Custom: 'info' };

function HookCard({ n, name, tag, description, code, children }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderRadius: 3, bgcolor: '#fff', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: 'primary.main', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 14 }}>{n}</Box>
        <Typography variant="h6" fontWeight={800} sx={{ fontFamily: 'monospace', fontSize: '1.05rem' }}>{name}</Typography>
        <Chip size="small" label={tag} color={tagColors[tag]} variant="outlined" sx={{ ml: 'auto' }} />
      </Stack>
      <Typography variant="body2" color="text.secondary">{description}</Typography>
      <Box sx={{ flexGrow: 1 }}>{children}</Box>
      <CodeBlock code={code} title={`${name}.jsx`} />
    </Paper>
  );
}

/* 1 · useState --------------------------------------------------------------------- */
function UseStateDemo() {
  const [count, setCount] = useState(0);
  return (
    <HookCard n={1} name="useState" tag="Basic" description="Local state that re-renders the component when it changes."
      code={`const [count, setCount] = useState(0);\nsetCount((c) => c + 1);   // functional update`}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Button variant="contained" size="small" onClick={() => setCount((c) => c + 1)}>Clap 👏</Button>
        <Typography fontWeight={700}>{count} claps</Typography>
        <Button size="small" onClick={() => setCount(0)}>Reset</Button>
      </Stack>
    </HookCard>
  );
}

/* 2 · useReducer ------------------------------------------------------------------- */
function seatReducer(state, action) {
  switch (action.type) {
    case 'inc': return Math.min(state + 1, 10);
    case 'dec': return Math.max(state - 1, 0);
    case 'reset': return 0;
    default: return state;
  }
}
function UseReducerDemo() {
  const [seats, dispatch] = useReducer(seatReducer, 0);
  return (
    <HookCard n={2} name="useReducer" tag="Basic" description="Centralises complex state transitions in a pure reducer function."
      code={`const [seats, dispatch] = useReducer(seatReducer, 0);\ndispatch({ type: 'inc' });`}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Button size="small" variant="outlined" onClick={() => dispatch({ type: 'dec' })}>−</Button>
        <Typography fontWeight={700} sx={{ minWidth: 80, textAlign: 'center' }}>{seats} seats</Typography>
        <Button size="small" variant="outlined" onClick={() => dispatch({ type: 'inc' })}>+</Button>
        <Button size="small" onClick={() => dispatch({ type: 'reset' })}>Reset</Button>
      </Stack>
      <Typography variant="caption" color="text.secondary">Capped between 0 and 10 inside the reducer.</Typography>
    </HookCard>
  );
}

/* 3 · useContext ------------------------------------------------------------------- */
const AccentContext = createContext('#d81b60');
function AccentBadge() {
  const color = useContext(AccentContext); // reads the nearest provider's value
  return <Chip label={`Accent: ${color}`} sx={{ bgcolor: color, color: '#fff', fontWeight: 700 }} />;
}
function UseContextDemo() {
  const [accent, setAccent] = useState('#d81b60');
  return (
    <HookCard n={3} name="useContext" tag="Basic" description="Reads a value from the nearest Provider, avoiding prop drilling."
      code={`const AccentContext = createContext('#d81b60');\nconst color = useContext(AccentContext);`}>
      <AccentContext.Provider value={accent}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
          {['#d81b60', '#5e35b1', '#00897b'].map((c) => (
            <Button key={c} size="small" variant={accent === c ? 'contained' : 'outlined'} onClick={() => setAccent(c)} sx={{ minWidth: 0 }}>
              <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: c }} />
            </Button>
          ))}
          <AccentBadge />
        </Stack>
      </AccentContext.Provider>
    </HookCard>
  );
}

/* 4 · useRef ----------------------------------------------------------------------- */
function UseRefDemo() {
  const inputRef = useRef(null);
  const keystrokes = useRef(0); // mutable box: changing it does NOT re-render
  const [shown, setShown] = useState(0);
  return (
    <HookCard n={4} name="useRef" tag="Basic" description="Holds a DOM node or a mutable value that survives renders without causing one."
      code={`const inputRef = useRef(null);\ninputRef.current.focus();\nconst count = useRef(0);  // count.current++ → no re-render`}>
      <Stack spacing={1.5}>
        <TextField inputRef={inputRef} size="small" label="Type here" onChange={() => { keystrokes.current += 1; }} />
        <Stack direction="row" spacing={1} alignItems="center">
          <Button size="small" variant="outlined" onClick={() => inputRef.current.focus()}>Focus input</Button>
          <Button size="small" onClick={() => setShown(keystrokes.current)}>Read keystrokes</Button>
          <Chip size="small" label={`${shown} counted`} />
        </Stack>
      </Stack>
    </HookCard>
  );
}

/* 5 · useImperativeHandle ---------------------------------------------------------- */
const FancyInput = forwardRef(function FancyInput(props, ref) {
  const inner = useRef(null);
  const [shake, setShake] = useState(false);
  useImperativeHandle(ref, () => ({
    focus: () => inner.current.focus(),
    shake: () => { setShake(true); setTimeout(() => setShake(false), 400); },
  }), []);
  return (
    <TextField inputRef={inner} size="small" label="Child input"
      sx={{ transform: shake ? 'translateX(6px)' : 'none', transition: 'transform .08s' }} />
  );
});
function UseImperativeHandleDemo() {
  const ref = useRef(null);
  return (
    <HookCard n={5} name="useImperativeHandle" tag="Additional" description="Exposes a small, intentional API from a child to its parent through a ref."
      code={`useImperativeHandle(ref, () => ({\n  focus: () => inner.current.focus(),\n  shake: () => setShake(true),\n}), []);`}>
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
        <FancyInput ref={ref} />
        <Button size="small" variant="outlined" onClick={() => ref.current.focus()}>focus()</Button>
        <Button size="small" variant="outlined" onClick={() => ref.current.shake()}>shake()</Button>
      </Stack>
    </HookCard>
  );
}

/* 6 · useEffect -------------------------------------------------------------------- */
function Clock() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // cleanup on unmount
  }, []);
  return <Typography fontWeight={700} sx={{ fontFamily: 'monospace' }}>{time.toLocaleTimeString()}</Typography>;
}
function UseEffectDemo() {
  const [on, setOn] = useState(true);
  return (
    <HookCard n={6} name="useEffect" tag="Basic" description="Runs side effects after render (timers, subscriptions, fetches) and cleans up after itself."
      code={`useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);`}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Button size="small" variant="outlined" onClick={() => setOn((v) => !v)}>{on ? 'Unmount clock' : 'Mount clock'}</Button>
        {on ? <Clock /> : <Typography color="text.secondary">Timer cleaned up ✔</Typography>}
      </Stack>
    </HookCard>
  );
}

/* 7 · useLayoutEffect -------------------------------------------------------------- */
function UseLayoutEffectDemo() {
  const boxRef = useRef(null);
  const [long, setLong] = useState(false);
  const [height, setHeight] = useState(0);
  // Runs synchronously after DOM changes but BEFORE paint, so no flicker.
  useLayoutEffect(() => {
    setHeight(boxRef.current.getBoundingClientRect().height);
  }, [long]);
  return (
    <HookCard n={7} name="useLayoutEffect" tag="Additional" description="Like useEffect, but fires before the browser paints. Use it to measure the DOM."
      code={`useLayoutEffect(() => {\n  setHeight(ref.current.getBoundingClientRect().height);\n}, [text]);`}>
      <Button size="small" variant="outlined" onClick={() => setLong((v) => !v)}>Toggle text length</Button>
      <Box ref={boxRef} sx={{ mt: 1.5, p: 1.5, bgcolor: '#faf7fb', borderRadius: 2 }}>
        <Typography variant="body2">
          {long
            ? 'Dance is the hidden language of the soul. Every class at our studio builds strength, rhythm and confidence, from the first warm-up to the final bow on stage.'
            : 'Short text.'}
        </Typography>
      </Box>
      <Chip size="small" sx={{ mt: 1 }} label={`measured height: ${Math.round(height)}px`} />
    </HookCard>
  );
}

/* 8 · useInsertionEffect ----------------------------------------------------------- */
function UseInsertionEffectDemo() {
  const [hue, setHue] = useState(320);
  // Meant for CSS-in-JS libraries: injects <style> before any layout effects read styles.
  useInsertionEffect(() => {
    const tag = document.createElement('style');
    tag.textContent = `.ins-demo{background:hsl(${hue} 70% 45%);color:#fff;padding:12px 16px;border-radius:12px;font-weight:700;transition:background .2s}`;
    document.head.appendChild(tag);
    return () => tag.remove();
  }, [hue]);
  return (
    <HookCard n={8} name="useInsertionEffect" tag="Library" description="Injects styles before layout is computed. Built for CSS-in-JS library authors."
      code={`useInsertionEffect(() => {\n  const tag = document.createElement('style');\n  tag.textContent = '.box{background:hsl(' + hue + ' 70% 45%)}';\n  document.head.appendChild(tag);\n  return () => tag.remove();\n}, [hue]);`}>
      <Slider size="small" min={0} max={360} value={hue} onChange={(_, v) => setHue(v)} aria-label="Hue" />
      <Box className="ins-demo">Styled by an injected rule (hue {hue}°)</Box>
    </HookCard>
  );
}

/* 9 · useCallback ------------------------------------------------------------------ */
const stamp = () => {
  const d = new Date();
  return `${d.toLocaleTimeString()}.${String(d.getMilliseconds()).padStart(3, '0')}`;
};
const RenderChild = memo(function RenderChild({ label, onPing }) {
  return (
    <Paper variant="outlined" sx={{ p: 1, flex: 1 }}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>rendered {stamp()}</Typography>
      <Button size="small" onClick={onPing}>ping</Button>
    </Paper>
  );
});
function UseCallbackDemo() {
  const [n, setN] = useState(0);
  const unstable = () => {};                 // new function every render → memo is defeated
  const stable = useCallback(() => {}, []);  // same function every render → memo works
  return (
    <HookCard n={9} name="useCallback" tag="Performance" description="Keeps a function's identity stable so React.memo children can skip re-rendering."
      code={`const stable = useCallback(() => {}, []);\n<RenderChild onPing={stable} />   // skipped when parent re-renders`}>
      <Button size="small" variant="contained" onClick={() => setN((x) => x + 1)}>Re-render parent ({n})</Button>
      <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
        <RenderChild label="Inline function" onPing={unstable} />
        <RenderChild label="useCallback" onPing={stable} />
      </Stack>
    </HookCard>
  );
}

/* 10 · useMemo --------------------------------------------------------------------- */
const allStyles = ['Bollywood', 'Hip Hop', 'Kathak', 'Contemporary', 'Salsa', 'Bharatanatyam', 'Jazz', 'Ballet', 'Folk', 'Freestyle'];
function UseMemoDemo() {
  const [query, setQuery] = useState('');
  const [n, setN] = useState(0);
  const result = useMemo(
    () => ({ list: allStyles.filter((s) => s.toLowerCase().includes(query.toLowerCase())).sort(), at: stamp() }),
    [query]
  );
  return (
    <HookCard n={10} name="useMemo" tag="Performance" description="Caches a computed value until its dependencies change."
      code={`const result = useMemo(\n  () => allStyles.filter(match(query)).sort(),\n  [query]\n);`}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <TextField size="small" label="Filter styles" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Button size="small" onClick={() => setN((x) => x + 1)}>Unrelated re-render ({n})</Button>
      </Stack>
      <Typography variant="body2" sx={{ mt: 1 }}>{result.list.join(', ') || 'No match'}</Typography>
      <Typography variant="caption" color="text.secondary">Computed at {result.at} (does not change on unrelated re-renders)</Typography>
    </HookCard>
  );
}

/* 11 · useDebugValue --------------------------------------------------------------- */
function UseDebugValueDemo() {
  const [name, setName] = useLocalStorage('ds-hook-demo-name', '');
  return (
    <HookCard n={11} name="useDebugValue" tag="Additional" description="Adds a readable label to a custom hook in React DevTools. This custom hook also persists to localStorage."
      code={`function useLocalStorage(key, initial) {\n  const [value, setValue] = useState(/* … */);\n  useDebugValue(key + ' = ' + JSON.stringify(value));\n  return [value, setValue];\n}`}>
      <TextField size="small" label="Your name (saved)" value={name} onChange={(e) => setName(e.target.value)} />
      <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
        Refresh the page: it stays. Open React DevTools → Components to see the debug label.
      </Typography>
    </HookCard>
  );
}

/* 12 · useDeferredValue ------------------------------------------------------------ */
function SlowRow({ text }) {
  const t = performance.now();
  while (performance.now() - t < 1) { /* simulate expensive render */ }
  return <li>{text}</li>;
}
const SlowList = memo(function SlowList({ query }) {
  const items = Array.from({ length: 80 }, (_, i) => `${query || 'Class'} #${i + 1}`);
  return <Box component="ul" sx={{ m: 0, pl: 2.5, maxHeight: 110, overflow: 'auto' }}>{items.map((x) => <SlowRow key={x} text={x} />)}</Box>;
});
function UseDeferredValueDemo() {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  return (
    <HookCard n={12} name="useDeferredValue" tag="Performance" description="Lets urgent updates (typing) win over expensive ones (a slow list). The list lags behind instead of freezing the input."
      code={`const deferred = useDeferredValue(query);\n<SlowList query={deferred} />   // memoised child`}>
      <TextField size="small" label="Type quickly" value={query} onChange={(e) => setQuery(e.target.value)} />
      <Chip size="small" sx={{ ml: 1 }} color={query !== deferred ? 'warning' : 'success'} label={query !== deferred ? 'list catching up…' : 'list up to date'} />
      <Box sx={{ mt: 1, opacity: query !== deferred ? 0.5 : 1, transition: 'opacity .2s' }}><SlowList query={deferred} /></Box>
    </HookCard>
  );
}

/* 13 · useTransition --------------------------------------------------------------- */
function UseTransitionDemo() {
  const [tab, setTab] = useState('home');
  const [isPending, startTransition] = useTransition();
  const go = (t) => startTransition(() => setTab(t)); // marks the update as non-urgent
  return (
    <HookCard n={13} name="useTransition" tag="Performance" description="Marks a state update as non-urgent so the UI stays responsive, and tells you when it is still pending."
      code={`const [isPending, startTransition] = useTransition();\nstartTransition(() => setTab('schedule'));`}>
      <Stack direction="row" spacing={1} alignItems="center">
        {['home', 'schedule'].map((t) => (
          <Button key={t} size="small" variant={tab === t ? 'contained' : 'outlined'} onClick={() => go(t)}>{t === 'home' ? 'Home' : 'Schedule (slow)'}</Button>
        ))}
        {isPending && <Chip size="small" color="warning" label="pending…" />}
      </Stack>
      <Box sx={{ mt: 1.5, opacity: isPending ? 0.5 : 1 }}>
        {tab === 'home' ? <Typography>Welcome to the studio 👋</Typography> : <SlowList query="Slot" />}
      </Box>
    </HookCard>
  );
}

/* 14 · useId ----------------------------------------------------------------------- */
function UseIdDemo() {
  const id = useId(); // unique and stable, safe for SSR
  return (
    <HookCard n={14} name="useId" tag="Additional" description="Generates unique IDs that link labels to inputs for accessibility."
      code={`const id = useId();\n<label htmlFor={id + '-email'}>Email</label>\n<input id={id + '-email'} />`}>
      <Stack spacing={1}>
        <Box component="label" htmlFor={`${id}-email`} sx={{ fontWeight: 600, fontSize: 14 }}>Email</Box>
        <Box component="input" id={`${id}-email`} placeholder="you@example.com" sx={{ p: 1, borderRadius: 1, border: '1px solid #ccc', font: 'inherit' }} />
        <Typography variant="caption" color="text.secondary">Generated id: <code>{id}</code>. Click the label to focus the input.</Typography>
      </Stack>
    </HookCard>
  );
}

/* 15 · useSyncExternalStore -------------------------------------------------------- */
const subscribeResize = (cb) => {
  window.addEventListener('resize', cb);
  return () => window.removeEventListener('resize', cb);
};
const getWidth = () => window.innerWidth;
function UseSyncExternalStoreDemo() {
  const width = useSyncExternalStore(subscribeResize, getWidth);
  return (
    <HookCard n={15} name="useSyncExternalStore" tag="Library" description="Subscribes to data that lives outside React (browser APIs, Redux, Zustand) without tearing."
      code={`const width = useSyncExternalStore(\n  (cb) => { window.addEventListener('resize', cb); return () => window.removeEventListener('resize', cb); },\n  () => window.innerWidth\n);`}>
      <Typography>Viewport width: <b>{width}px</b></Typography>
      <Typography variant="caption" color="text.secondary">Resize the window. Zustand and React-Redux use this hook internally.</Typography>
    </HookCard>
  );
}

/* 16 · custom hook ----------------------------------------------------------------- */
function UseDebounceDemo() {
  const [text, setText] = useState('');
  const debounced = useDebounce(text, 600);
  return (
    <HookCard n={16} name="useDebounce (custom)" tag="Custom" description="Your own hooks compose the built-ins into reusable logic."
      code={`function useDebounce(value, delay = 400) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(id);\n  }, [value, delay]);\n  return debounced;\n}`}>
      <TextField size="small" label="Type something" value={text} onChange={(e) => setText(e.target.value)} />
      <Typography variant="body2" sx={{ mt: 1 }}>Live: <b>{text || '…'}</b></Typography>
      <Typography variant="body2">Debounced (600ms): <b>{debounced || '…'}</b></Typography>
    </HookCard>
  );
}

/* Page ----------------------------------------------------------------------------- */
const demos = [
  UseStateDemo, UseReducerDemo, UseContextDemo, UseRefDemo, UseImperativeHandleDemo, UseEffectDemo, UseLayoutEffectDemo,
  UseInsertionEffectDemo, UseCallbackDemo, UseMemoDemo, UseDebugValueDemo, UseDeferredValueDemo, UseTransitionDemo,
  UseIdDemo, UseSyncExternalStoreDemo, UseDebounceDemo,
];

export default function HooksPage() {
  return (
    <>
      <Typography variant="h4" gutterBottom>16 React hooks, live</Typography>
      <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 780 }}>
        All 15 built-in React 18 hooks plus a custom one. Each card has a working demo and the essential code.
      </Typography>
      <Grid container spacing={3}>
        {demos.map((Demo, i) => (
          <Grid item xs={12} md={6} key={i}><Demo /></Grid>
        ))}
      </Grid>
    </>
  );
}
