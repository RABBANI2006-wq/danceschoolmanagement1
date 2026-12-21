import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Alert, Avatar, Box, Button, Card, CardContent, Chip, CircularProgress, Grid, IconButton, Paper, Skeleton,
  Stack, Switch, FormControlLabel, Tab, Table, TableBody, TableCell, TableHead, TableRow, Tabs, TextField, Typography,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DemoCard from '../components/DemoCard';
import CodeBlock from '../components/CodeBlock';
import { classes, formatINR, styles } from '../../data/classes';
import { useEnrollment } from '../../store/enrollment/EnrollmentContext';
import { selectFavoriteCount, selectFavoriteIds, useFavoritesStore } from '../../store/useFavoritesStore';
import {
  fetchCatalog, reset, selectCatalog, selectVisibleClasses, setQuery, setStyle, toggleFailure,
} from '../../store/redux/catalogSlice';

/* ------------------------------ Context + useReducer ------------------------------ */
const contextCode = `// Two contexts: components that only dispatch never re-render on state changes
const StateContext = createContext(null);
const DispatchContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':    return { ...state, items: addOrIncrement(state.items, action.item) };
    case 'REMOVE': return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case 'CLEAR':  return { ...state, items: [] };
    default: throw new Error('Unknown action');
  }
}

const [state, dispatch] = useReducer(reducer, initialState, init);
dispatch({ type: 'ADD', item: danceClass });`;

function ContextTab() {
  const { items, count, total, history, add, decrement, remove, clear, openDrawer } = useEnrollment();

  return (
    <DemoCard
      title="Enrollment cart"
      tag="Context API + useReducer"
      description="Built-in React only. A reducer describes every legal state change, and the provider shares it app-wide. This same cart powers the drawer in the navbar and the Enroll buttons on the Classes page."
    >
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Stack spacing={1.5}>
            {classes.map((c) => (
              <Paper key={c.id} variant="outlined" sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar variant="rounded" src={c.img} alt="" sx={{ width: 52, height: 52 }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={700}>{c.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{formatINR(c.price)} / month</Typography>
                </Box>
                <Button size="small" variant="contained" onClick={() => add(c)}>Add</Button>
              </Paper>
            ))}
          </Stack>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 2.5, bgcolor: '#faf7fb', height: '100%' }}>
            <Typography fontWeight={800} gutterBottom>Reducer state</Typography>
            {items.length === 0 && <Typography color="text.secondary">Cart is empty. Add a class.</Typography>}
            {items.map((i) => (
              <Stack key={i.id} direction="row" alignItems="center" spacing={1} sx={{ py: 0.5 }}>
                <Typography sx={{ flexGrow: 1 }}>{i.title} × {i.seats}</Typography>
                <Button size="small" onClick={() => decrement(i.id)}>−1</Button>
                <Button size="small" color="error" onClick={() => remove(i.id)}>Remove</Button>
              </Stack>
            ))}
            <Typography sx={{ mt: 1.5 }}>
              <b>{count}</b> seat(s) · <b>{formatINR(total)}</b> / month
            </Typography>
            <Typography variant="caption" color="text.secondary" component="div" sx={{ mt: 1.5 }}>
              Last dispatched actions
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={0.5} sx={{ mt: 0.5, minHeight: 28 }}>
              {history.length ? history.map((h, idx) => <Chip key={idx} size="small" label={h} />) : <Typography variant="caption">none yet</Typography>}
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <Button size="small" variant="outlined" onClick={openDrawer}>Open cart drawer</Button>
              <Button size="small" color="inherit" onClick={clear} disabled={!items.length}>Clear</Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
      <Box sx={{ mt: 3 }}><CodeBlock title="EnrollmentContext.jsx" code={contextCode} /></Box>
    </DemoCard>
  );
}

/* ----------------------------------- Zustand -------------------------------------- */
const zustandCode = `export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => set((s) => ({
        ids: s.ids.includes(id) ? s.ids.filter(x => x !== id) : [...s.ids, id],
      })),
    }),
    { name: 'ds-favorites-v1' }   // saved to localStorage
  )
);

// In a component: subscribe to just the slice you need
const ids = useFavoritesStore((s) => s.ids);`;

const FavCard = memo(function FavCard({ c, active, onToggle }) {
  return (
    <Card variant="outlined" sx={{ position: 'relative' }}>
      <Box component="img" src={c.img} alt={c.title} sx={{ width: '100%', height: 120, objectFit: 'cover', display: 'block' }} />
      <IconButton
        onClick={() => onToggle(c.id)}
        aria-label={active ? `Remove ${c.title} from favourites` : `Add ${c.title} to favourites`}
        sx={{ position: 'absolute', top: 6, right: 6, bgcolor: 'rgba(255,255,255,.9)', '&:hover': { bgcolor: '#fff' } }}
        color="primary" size="small"
      >
        {active ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      </IconButton>
      <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Typography fontWeight={700}>{c.title}</Typography>
      </CardContent>
    </Card>
  );
});

function ZustandTab() {
  const ids = useFavoritesStore(selectFavoriteIds);
  const count = useFavoritesStore(selectFavoriteCount);
  const toggle = useFavoritesStore((s) => s.toggle);
  const clear = useFavoritesStore((s) => s.clear);

  return (
    <DemoCard
      title="Favourite classes"
      tag="Zustand"
      description="No provider and no boilerplate: the store is a hook. Components subscribe to slices, so only what changed re-renders. Refresh the page and your favourites are still there, thanks to the persist middleware."
    >
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
        <Chip color="primary" label={`${count} favourite${count === 1 ? '' : 's'}`} />
        <Button size="small" onClick={clear} disabled={!count}>Clear all</Button>
      </Stack>
      <Grid container spacing={2}>
        {classes.map((c) => (
          <Grid item xs={6} md={3} key={c.id}>
            <FavCard c={c} active={ids.includes(c.id)} onToggle={toggle} />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: 3 }}><CodeBlock title="useFavoritesStore.js" code={zustandCode} /></Box>
    </DemoCard>
  );
}

/* ---------------------------------- Redux Toolkit --------------------------------- */
const reduxCode = `const fetchCatalog = createAsyncThunk('catalog/fetch', async (_, { getState, rejectWithValue }) => {
  try { return await api.fetchClassCatalog(); }
  catch (err) { return rejectWithValue(toUserMessage(err)); }
});

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: { items: [], status: 'idle', error: null, style: 'All' },
  reducers: { setStyle: (state, action) => { state.style = action.payload; } }, // Immer
  extraReducers: (builder) => builder
    .addCase(fetchCatalog.pending,   (s) => { s.status = 'loading'; })
    .addCase(fetchCatalog.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
    .addCase(fetchCatalog.rejected,  (s, a) => { s.status = 'failed'; s.error = a.payload; }),
});

const visible = useSelector(selectVisibleClasses);  // memoised with createSelector`;

function ReduxTab() {
  const dispatch = useDispatch();
  const { status, error, style, query, simulateFailure } = useSelector(selectCatalog);
  const visible = useSelector(selectVisibleClasses);

  useEffect(() => {
    dispatch(fetchCatalog());
  }, [dispatch]);

  return (
    <DemoCard
      title="Class catalog from a (fake) server"
      tag="Redux Toolkit"
      description="Predictable, centralised state with first-class async support. createAsyncThunk tracks loading, success and failure; createSelector memoises the filtered list. Open the Redux DevTools extension to time-travel through every action."
    >
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }} sx={{ mb: 2 }}>
        <TextField size="small" label="Search classes" value={query} onChange={(e) => dispatch(setQuery(e.target.value))} sx={{ minWidth: 220 }} />
        <Stack direction="row" flexWrap="wrap" gap={1} sx={{ flexGrow: 1 }}>
          {styles.map((s) => (
            <Chip key={s} label={s} clickable color={style === s ? 'primary' : 'default'} onClick={() => dispatch(setStyle(s))} />
          ))}
        </Stack>
        <FormControlLabel control={<Switch checked={simulateFailure} onChange={() => dispatch(toggleFailure())} />} label="Simulate failure" />
        <Button variant="outlined" onClick={() => { dispatch(reset()); dispatch(fetchCatalog()); }} disabled={status === 'loading'}>
          {status === 'loading' ? <CircularProgress size={20} /> : 'Reload'}
        </Button>
      </Stack>

      <Chip size="small" sx={{ mb: 2 }} label={`status: ${status}`} color={status === 'failed' ? 'error' : status === 'succeeded' ? 'success' : 'default'} />

      {status === 'failed' && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={() => dispatch(fetchCatalog())}>Retry</Button>} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2}>
        {status === 'loading' &&
          [0, 1, 2, 3].map((n) => (
            <Grid item xs={6} md={3} key={n}><Skeleton variant="rounded" height={180} /></Grid>
          ))}
        {status === 'succeeded' && visible.map((c) => (
          <Grid item xs={6} md={3} key={c.id}>
            <Card variant="outlined">
              <Box component="img" src={c.img} alt={c.title} sx={{ width: '100%', height: 110, objectFit: 'cover', display: 'block' }} />
              <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Typography fontWeight={700}>{c.title}</Typography>
                <Typography variant="body2" color="text.secondary">{c.style} · {c.time}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {status === 'succeeded' && visible.length === 0 && (
          <Grid item xs={12}><Typography color="text.secondary">No classes match your filters.</Typography></Grid>
        )}
      </Grid>
      <Box sx={{ mt: 3 }}><CodeBlock title="catalogSlice.js" code={reduxCode} /></Box>
    </DemoCard>
  );
}

/* ----------------------------------- Comparison ----------------------------------- */
const rows = [
  ['Setup / boilerplate', 'None (built into React)', 'Very small', 'Moderate (slice + store + Provider)'],
  ['Re-render control', 'All consumers update; split contexts', 'Selector-based, fine-grained', 'Selector-based, fine-grained'],
  ['Async handling', 'Manual (effects)', 'Plain async functions in actions', 'createAsyncThunk / RTK Query'],
  ['DevTools', 'React DevTools only', 'Optional middleware', 'Excellent, time-travel'],
  ['Best for', 'Theme, auth, small shared state', 'Small-to-mid apps, UI state', 'Large apps, strict team conventions'],
];

function CompareTab() {
  return (
    <DemoCard title="Which one should I use?" tag="Comparison" description="There is no single winner. The right tool depends on how much shared state you have and how big the team is.">
      <Box sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {['', 'Context + useReducer', 'Zustand', 'Redux Toolkit'].map((h) => <TableCell key={h} sx={{ fontWeight: 800 }}>{h}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(([k, ...cells]) => (
              <TableRow key={k}>
                <TableCell sx={{ fontWeight: 700 }}>{k}</TableCell>
                {cells.map((c, i) => <TableCell key={i}>{c}</TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </DemoCard>
  );
}

/* -------------------------------------- Page -------------------------------------- */
const tabs = [
  { label: 'Context + useReducer', el: <ContextTab /> },
  { label: 'Zustand', el: <ZustandTab /> },
  { label: 'Redux Toolkit', el: <ReduxTab /> },
  { label: 'Comparison', el: <CompareTab /> },
];

export default function StatePage() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <Typography variant="h4" gutterBottom>State management</Typography>
      <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 760 }}>
        Three approaches, three real features. Add classes to the cart, favourite a few, then check the navbar: the badges update from the same stores.
      </Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto" sx={{ mb: 3 }}>
        {tabs.map((t) => <Tab key={t.label} label={t.label} sx={{ fontWeight: 700 }} />)}
      </Tabs>
      {tabs[tab].el}
    </>
  );
}
