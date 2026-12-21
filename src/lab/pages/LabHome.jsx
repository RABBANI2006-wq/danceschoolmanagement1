import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Card, CardActions, CardContent, Chip, Grid, Stack, Typography } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import BoltIcon from '@mui/icons-material/Bolt';
import SpeedIcon from '@mui/icons-material/Speed';
import CodeIcon from '@mui/icons-material/Code';
import WebhookIcon from '@mui/icons-material/Webhook';
import { topics } from '../topics';
import SectionTitle from '../../Components/SectionTitle';

const modules = [
  {
    icon: <StorageIcon fontSize="large" />, title: 'State Management', to: '/lab/state',
    text: 'Three ways to manage state, side by side, powering the real enrollment cart and favourites.',
    topics: ['Context + useReducer', 'Zustand', 'Redux Toolkit'],
  },
  {
    icon: <BoltIcon fontSize="large" />, title: 'Async JavaScript', to: '/lab/async',
    text: 'Promise chains, concurrency helpers and rate limiting, with timings you can see.',
    topics: ['Promise chaining', 'all / race / allSettled', 'Debounce', 'Throttle'],
  },
  {
    icon: <SpeedIcon fontSize="large" />, title: 'Errors & Performance', to: '/lab/performance',
    text: 'Resilient error handling and measurable performance wins, including a visible memory leak.',
    topics: ['Custom errors', 'Error boundaries', 'Lazy loading', 'Code splitting', 'Memory leaks'],
  },
  {
    icon: <CodeIcon fontSize="large" />, title: 'TypeScript', to: '/lab/typescript',
    text: 'From annotations to advanced types, with real .ts modules running live in the browser.',
    topics: ['Basics', 'Functions', 'Interfaces', 'Union & intersection'],
  },
  {
    icon: <WebhookIcon fontSize="large" />, title: '16 React Hooks', to: '/lab/hooks',
    text: 'Every built-in hook plus a custom one, each with a small interactive example.',
    topics: ['useState → useSyncExternalStore', 'useTransition', 'Custom hooks'],
  },
];

const stack = ['React 18', 'React Router 6', 'Material UI 5', 'Redux Toolkit', 'Zustand', 'Context API', 'TypeScript', 'Code splitting', 'ES2022', 'Fetch API', 'Web Storage', 'DOM APIs'];

const extra = Object.entries(topics).map(([key, t]) => ({ icon: <CodeIcon fontSize="large" />, title: t.label, to: `/lab/${key}`, text: t.blurb, topics: [t.eyebrow.toLowerCase()] }));

export default function LabHome() {
  return (
    <>
      <SectionTitle
        eyebrow="WHAT'S INSIDE"
        title="Concepts, implemented, not just described"
        subtitle="Each module is a working feature of this dance-school app. Open a tab, interact with it, and read the code beside it."
      />
      <Grid container spacing={3}>
        {[...modules, ...extra].map((m) => (
          <Grid item xs={12} md={6} lg={4} key={m.title}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ color: 'primary.main', mb: 1 }}>{m.icon}</Box>
                <Typography variant="h6" fontWeight={800} gutterBottom>{m.title}</Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>{m.text}</Typography>
                <Stack direction="row" flexWrap="wrap" gap={0.8}>
                  {m.topics.map((t) => <Chip key={t} size="small" label={t} />)}
                </Stack>
              </CardContent>
              <CardActions sx={{ p: 2 }}>
                <Button component={RouterLink} to={m.to} variant="contained" size="small">Open demo</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="overline" color="primary" fontWeight={800} letterSpacing={2}>BUILT WITH</Typography>
        <Stack direction="row" justifyContent="center" flexWrap="wrap" gap={1} sx={{ mt: 1.5 }}>
          {stack.map((s) => <Chip key={s} label={s} color="secondary" variant="outlined" />)}
        </Stack>
      </Box>
    </>
  );
}
