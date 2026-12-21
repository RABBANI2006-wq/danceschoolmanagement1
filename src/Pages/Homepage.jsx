import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Button, Grid, Card, CardContent, CardMedia, Stack, Avatar, Paper } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupsIcon from '@mui/icons-material/Groups';
import SchoolIcon from '@mui/icons-material/School';
import StarIcon from '@mui/icons-material/Star';
import SectionTitle from '../Components/SectionTitle';
import CtaBanner from '../Components/CtaBanner';
import hero from '../Assets/Images/hero.jpg';
import bollywood from '../Assets/Images/bollywood.jpg';
import hiphop from '../Assets/Images/hiphop.jpg';
import kathak from '../Assets/Images/kathak.jpg';
import contemporary from '../Assets/Images/contemporary.jpg';

const styles = [
  { title: 'Bollywood', img: bollywood, text: 'Energetic, colourful and fun for every age.' },
  { title: 'Hip Hop', img: hiphop, text: 'Street style, grooves and freestyle confidence.' },
  { title: 'Kathak', img: kathak, text: 'Classical footwork, grace and storytelling.' },
  { title: 'Contemporary', img: contemporary, text: 'Fluid movement and creative expression.' },
];
const why = [
  { icon: <SchoolIcon fontSize="large" />, t: 'Expert Instructors', d: 'Trained professionals with stage and teaching experience.' },
  { icon: <GroupsIcon fontSize="large" />, t: 'Small Batches', d: 'Personal attention so every student improves faster.' },
  { icon: <EmojiEventsIcon fontSize="large" />, t: 'Stage Showcases', d: 'Regular performances to build confidence and joy.' },
];
const reviews = [
  { n: 'Ananya R.', r: 'My daughter looks forward to every class. The teachers are wonderful!' },
  { n: 'Karthik S.', r: 'Joined as a complete beginner and now I perform on stage. Highly recommend.' },
  { n: 'Meera P.', r: 'Great studio, friendly atmosphere and fantastic Kathak training.' },
];

export default function Homepage() {
  return (
    <>
      <Box className="hero"
        sx={{ backgroundImage: `linear-gradient(120deg,rgba(21,15,36,.88),rgba(94,53,177,.45)), url(${hero})` }}>
        <Container className="fade-in">
          <Typography variant="overline" sx={{ letterSpacing: 3, color: '#ff80ab', fontWeight: 700 }}>Welcome to Dance School</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.6rem', md: '4.2rem' }, lineHeight: 1.1, my: 2 }}>
            Move. Express. <span className="grad-text">Shine.</span>
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 560, mb: 4, fontWeight: 400, opacity: 0.9 }}>
            Learn from passionate instructors in a friendly, energetic studio. Classes for kids, teens and adults.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" size="large" component={RouterLink} to="/classes">Explore Classes</Button>
            <Button variant="outlined" color="inherit" size="large" component={RouterLink} to="/contact">Book a Trial</Button>
          </Stack>
        </Container>
      </Box>

      <Container sx={{ py: 10 }}>
        <SectionTitle eyebrow="WHY CHOOSE US" title="Where passion meets technique" />
        <Grid container spacing={3}>
          {why.map((w) => (
            <Grid item xs={12} md={4} key={w.t}>
              <Paper sx={{ p: 4, textAlign: 'center', height: '100%' }} elevation={0}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>{w.icon}</Avatar>
                <Typography variant="h6" fontWeight={700} gutterBottom>{w.t}</Typography>
                <Typography color="text.secondary">{w.d}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: '#fff', py: 10 }}>
        <Container>
          <SectionTitle eyebrow="DANCE STYLES" title="Popular styles" subtitle="Pick a style that matches your energy." />
          <Grid container spacing={3}>
            {styles.map((f) => (
              <Grid item xs={12} sm={6} md={3} key={f.title}>
                <Card sx={{ height: '100%' }}>
                  <CardMedia component="img" image={f.img} alt={f.title} className="card-img" />
                  <CardContent>
                    <Typography variant="h6" fontWeight={700}>{f.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{f.text}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container sx={{ py: 10 }}>
        <SectionTitle eyebrow="TESTIMONIALS" title="Loved by our students" />
        <Grid container spacing={3}>
          {reviews.map((r) => (
            <Grid item xs={12} md={4} key={r.n}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" mb={1}>{[...Array(5)].map((_, i) => <StarIcon key={i} sx={{ color: '#ffb300' }} />)}</Stack>
                  <Typography sx={{ fontStyle: 'italic', mb: 2 }}>“{r.r}”</Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ bgcolor: 'secondary.main' }}>{r.n[0]}</Avatar>
                    <Typography fontWeight={700}>{r.n}</Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <CtaBanner />
    </>
  );
}
