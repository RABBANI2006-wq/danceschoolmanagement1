import { Box, Typography } from '@mui/material';

// Pretend this is a big charting component. It lives in its own JS chunk and is
// only downloaded when the user asks for it (see React.lazy in PerformancePage).
const data = [
  { m: 'Jul', v: 42 }, { m: 'Aug', v: 55 }, { m: 'Sep', v: 71 }, { m: 'Oct', v: 64 },
  { m: 'Nov', v: 88 }, { m: 'Dec', v: 97 },
];

export default function HeavyChart() {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <Box>
      <Typography fontWeight={700} gutterBottom>New students per month</Typography>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 180, px: 1 }}>
        {data.map((d) => (
          <Box key={d.m} sx={{ flex: 1, textAlign: 'center' }}>
            <Typography variant="caption" fontWeight={700}>{d.v}</Typography>
            <Box
              sx={{
                height: `${(d.v / max) * 140}px`, borderRadius: '8px 8px 0 0',
                background: 'linear-gradient(180deg,#d81b60,#5e35b1)', transition: 'height .6s',
              }}
            />
            <Typography variant="caption" color="text.secondary">{d.m}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
