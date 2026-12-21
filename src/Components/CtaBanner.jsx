import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Button } from '@mui/material';

export default function CtaBanner() {
  return (
    <Box sx={{ background: 'linear-gradient(120deg,#d81b60,#5e35b1)', color: '#fff', py: 8, textAlign: 'center' }}>
      <Container>
        <Typography variant="h4" gutterBottom>Ready to take your first step?</Typography>
        <Typography sx={{ mb: 3, opacity: 0.9 }}>Book a free trial class and feel the rhythm.</Typography>
        <Button variant="contained" color="inherit" component={RouterLink} to="/contact" sx={{ color: 'primary.main', bgcolor: '#fff' }}>
          Book Free Trial
        </Button>
      </Container>
    </Box>
  );
}
