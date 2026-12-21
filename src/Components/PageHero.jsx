import { Box, Container, Typography } from '@mui/material';

export default function PageHero({ title, subtitle, image }) {
  return (
    <Box className="page-hero"
      sx={{ backgroundImage: `linear-gradient(120deg,rgba(21,15,36,.85),rgba(94,53,177,.55)), url(${image})` }}>
      <Container className="fade-in">
        <Typography variant="h3">{title}</Typography>
        {subtitle && <Typography variant="h6" sx={{ mt: 1, opacity: 0.9, fontWeight: 400 }}>{subtitle}</Typography>}
      </Container>
    </Box>
  );
}
