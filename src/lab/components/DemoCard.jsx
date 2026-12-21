import { Box, Chip, Paper, Typography } from '@mui/material';

// Consistent shell for every demo: eyebrow chip, title, short explanation, live area.
/**
 * @param {{ title: string, tag?: string, description?: string, children?: import('react').ReactNode, sx?: object }} props
 */
export default function DemoCard({ title, tag, description, children, sx }) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: 3, bgcolor: '#fff', ...sx }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
        <Typography variant="h6" fontWeight={800}>{title}</Typography>
        {tag && <Chip size="small" label={tag} color="secondary" variant="outlined" />}
      </Box>
      {description && <Typography color="text.secondary" sx={{ mb: 2.5, maxWidth: 760 }}>{description}</Typography>}
      {children}
    </Paper>
  );
}
