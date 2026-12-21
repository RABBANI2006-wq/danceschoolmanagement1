import { Container, Grid, Typography, Box, Paper, Avatar, Stack } from '@mui/material';
import PageHero from '../Components/PageHero';
import SectionTitle from '../Components/SectionTitle';
import CtaBanner from '../Components/CtaBanner';
import studio from '../Assets/Images/studio.jpg';
import hero2 from '../Assets/Images/hero2.jpg';

const stats = [['10+', 'Years of experience'], ['500+', 'Happy students'], ['15', 'Expert instructors'], ['50+', 'Stage shows']];
const team = [
  { n: 'Priya Sharma', r: 'Founder & Kathak Guru' },
  { n: 'Rohan Mehta', r: 'Hip Hop Coach' },
  { n: 'Sneha Iyer', r: 'Bollywood Instructor' },
  { n: 'Arjun Nair', r: 'Contemporary Coach' },
];

export default function Aboutpage() {
  return (
    <>
      <PageHero title="About Us" subtitle="Our story, our studio, our passion" image={hero2} />
      <Container sx={{ py: 10 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box component="img" src={studio} alt="Studio" sx={{ width: '100%', borderRadius: 4, boxShadow: '0 20px 50px rgba(60,20,90,.2)' }} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="overline" color="primary" fontWeight={800} letterSpacing={2}>OUR STORY</Typography>
            <Typography variant="h4" gutterBottom>A home for every dancer</Typography>
            <Typography color="text.secondary" paragraph>
              We started with a simple idea: dance should be joyful, inclusive and accessible. Today our
              studio offers classical and contemporary styles for kids, teens and adults.
            </Typography>
            <Typography color="text.secondary">
              Our instructors focus on technique, confidence and fun, with regular showcases so every
              student gets to shine on stage.
            </Typography>
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ background: 'linear-gradient(120deg,#d81b60,#5e35b1)', color: '#fff', py: 6 }}>
        <Container>
          <Grid container spacing={3} textAlign="center">
            {stats.map(([n, l]) => (
              <Grid item xs={6} md={3} key={l}>
                <Typography variant="h3">{n}</Typography>
                <Typography sx={{ opacity: 0.9 }}>{l}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container sx={{ py: 10 }}>
        <SectionTitle eyebrow="OUR TEAM" title="Meet the instructors" />
        <Grid container spacing={3}>
          {team.map((t) => (
            <Grid item xs={12} sm={6} md={3} key={t.n}>
              <Paper elevation={0} sx={{ p: 3, textAlign: 'center', boxShadow: '0 8px 30px rgba(60,20,90,.10)' }}>
                <Avatar sx={{ width: 88, height: 88, mx: 'auto', mb: 2, bgcolor: 'secondary.main', fontSize: 34 }}>{t.n[0]}</Avatar>
                <Stack><Typography fontWeight={700}>{t.n}</Typography><Typography variant="body2" color="text.secondary">{t.r}</Typography></Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
      <CtaBanner />
    </>
  );
}
