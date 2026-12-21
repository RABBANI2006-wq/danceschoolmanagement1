import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, Grid, Paper, Stack, Typography } from '@mui/material';
import ReplayIcon from '@mui/icons-material/Replay';
import DemoCard from './DemoCard';
import CodeBlock from './CodeBlock';

// Shows the REAL source of `fn` beside its live result. fn(box) may return [label, value] rows,
// may be async, and may build DOM inside `box` (used by the DOM demos).
export default function Snippet({ title, tag, description, fn, file = 'demo.js' }) {
  const host = useRef(null);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  const run = useCallback(async () => {
    const box = document.createElement('div');
    host.current?.replaceChildren(box);
    try {
      setError('');
      setRows((await fn(box)) || []);
    } catch (e) {
      setError(`${e.name}: ${e.message}`);
    }
  }, [fn]);

  useEffect(() => { run(); }, [run]);

  return (
    <DemoCard title={title} tag={tag} description={description}>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}><CodeBlock title={file} code={String(fn)} /></Grid>
        <Grid item xs={12} lg={5}>
          <Paper variant="outlined" sx={{ p: 2, bgcolor: '#faf7fb', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="overline" color="primary" fontWeight={800}>Live output</Typography>
              <Button size="small" startIcon={<ReplayIcon />} onClick={run}>Run again</Button>
            </Stack>
            {error && <Alert severity="error" sx={{ my: 1 }}>{error}</Alert>}
            <Box ref={host} sx={{ '& button': { mr: 1, mb: 1 }, '& li': { cursor: 'pointer', py: 0.3 }, '& .on': { color: '#d81b60', fontWeight: 700 } }} />
            <Stack spacing={1} sx={{ mt: 1 }}>
              {rows.map(([label, value]) => (
                <Box key={label}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>{label}</Typography>
                  <Typography sx={{ fontWeight: 600, wordBreak: 'break-word', whiteSpace: 'pre-wrap' }}>{String(value)}</Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </DemoCard>
  );
}
