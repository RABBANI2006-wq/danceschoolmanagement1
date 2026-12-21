import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Grid, Typography, Link, Stack, IconButton } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';

const links = [['Home', '/'], ['About', '/about'], ['Classes', '/classes'], ['Gallery', '/gallery'], ['Contact', '/contact']];

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#150f24', color: 'grey.400', pt: 7, pb: 3 }}>
      <Container>
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Typography variant="h6" color="#fff" fontWeight={800} gutterBottom>Dance School</Typography>
            <Typography variant="body2" sx={{ maxWidth: 360 }}>
              Classical to contemporary, kids to adults. Learn, perform and fall in love with dance.
            </Typography>
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography color="#fff" fontWeight={700} gutterBottom>Quick Links</Typography>
            <Stack spacing={0.5}>
              {links.map(([l, to]) => <Link key={to} component={RouterLink} to={to} color="inherit" underline="hover">{l}</Link>)}
            </Stack>
          </Grid>
          <Grid item xs={6} md={4}>
            <Typography color="#fff" fontWeight={700} gutterBottom>Follow Us</Typography>
            <Stack direction="row">
              {[InstagramIcon, FacebookIcon, YouTubeIcon].map((I, i) => <IconButton key={i} sx={{ color: 'grey.400' }}><I /></IconButton>)}
            </Stack>
          </Grid>
        </Grid>
        <Typography variant="body2" textAlign="center" sx={{ mt: 5, pt: 3, borderTop: '1px solid #2c2340' }}>
          © {new Date().getFullYear()} Dance School. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
