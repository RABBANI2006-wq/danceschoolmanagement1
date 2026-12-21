import { useState } from 'react';
import { Container, Grid, TextField, Button, Typography, Paper, Alert, Stack } from '@mui/material';
import PlaceIcon from '@mui/icons-material/Place';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import PageHero from '../Components/PageHero';
import hero2 from '../Assets/Images/hero2.jpg';

export default function Contactpage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <PageHero title="Contact Us" subtitle="Book a free trial class today" image={hero2} />
      <Container sx={{ py: 10 }}>
        <Grid container spacing={5}>
          <Grid item xs={12} md={5}>
            <Typography variant="h5" fontWeight={700} gutterBottom>Get in touch</Typography>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1}><PlaceIcon color="primary" /><Typography>Bengaluru, Karnataka</Typography></Stack>
              <Stack direction="row" spacing={1}><PhoneIcon color="primary" /><Typography>+91 00000 00000</Typography></Stack>
              <Stack direction="row" spacing={1}><EmailIcon color="primary" /><Typography>hello@danceschool.com</Typography></Stack>
            </Stack>
          </Grid>
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 3 }} elevation={3}>
              {sent && <Alert severity="success" sx={{ mb: 2 }}>Thanks! We will contact you soon.</Alert>}
              <form onSubmit={onSubmit}>
                <Stack spacing={2}>
                  <TextField label="Name" name="name" value={form.name} onChange={onChange} required fullWidth />
                  <TextField label="Email" name="email" type="email" value={form.email} onChange={onChange} required fullWidth />
                  <TextField label="Message" name="message" value={form.message} onChange={onChange} multiline rows={4} required fullWidth />
                  <Button type="submit" variant="contained" size="large">Send Message</Button>
                </Stack>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
