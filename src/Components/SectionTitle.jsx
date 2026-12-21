import { Box, Typography } from '@mui/material';

export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <Box textAlign="center" mb={6}>
      {eyebrow && <Typography variant="overline" color="primary" fontWeight={800} letterSpacing={2}>{eyebrow}</Typography>}
      <Typography variant="h4" gutterBottom>{title}</Typography>
      {subtitle && <Typography color="text.secondary" sx={{ maxWidth: 620, mx: 'auto' }}>{subtitle}</Typography>}
    </Box>
  );
}
