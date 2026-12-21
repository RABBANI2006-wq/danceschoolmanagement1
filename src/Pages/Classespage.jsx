import { Container, Grid, Card, CardMedia, CardContent, CardActions, Button, Typography, Chip, Paper, List, ListItem, ListItemIcon, ListItemText, Box, IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { Link as RouterLink } from 'react-router-dom';
import PageHero from '../Components/PageHero';
import SectionTitle from '../Components/SectionTitle';
import hero3 from '../Assets/Images/hero3.jpg';
import { classes, formatINR } from '../data/classes';
import { useEnrollment } from '../store/enrollment/EnrollmentContext';
import { useFavoritesStore } from '../store/useFavoritesStore';
const plans = [
  { n: 'Starter', p: '₹1,500', f: ['4 classes / month', '1 dance style', 'Free trial class'] },
  { n: 'Popular', p: '₹2,800', f: ['8 classes / month', '2 dance styles', 'Showcase entry'], hot: true },
  { n: 'Pro', p: '₹4,500', f: ['Unlimited classes', 'All dance styles', 'Private coaching session'] },
];

export default function Classespage() {
  const { add, openDrawer } = useEnrollment();            // Context API + useReducer
  const favoriteIds = useFavoritesStore((st) => st.ids);  // Zustand
  const toggleFavorite = useFavoritesStore((st) => st.toggle);

  return (
    <>
      <PageHero title="Our Classes" subtitle="Find the style that moves you" image={hero3} />
      <Container sx={{ py: 10 }}>
        <SectionTitle eyebrow="WEEKLY SCHEDULE" title="Choose your style" />
        <Grid container spacing={3}>
          {classes.map((c) => (
            <Grid item xs={12} sm={6} md={3} key={c.title}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <IconButton
                  onClick={() => toggleFavorite(c.id)}
                  aria-label={favoriteIds.includes(c.id) ? `Remove ${c.title} from favourites` : `Add ${c.title} to favourites`}
                  color="primary" size="small"
                  sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1, bgcolor: 'rgba(255,255,255,.92)', '&:hover': { bgcolor: '#fff' } }}
                >
                  {favoriteIds.includes(c.id) ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
                <CardMedia component="img" image={c.img} alt={c.title} className="card-img" />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" fontWeight={700}>{c.title}</Typography>
                  <Chip label={c.level} size="small" color="secondary" sx={{ my: 1 }} />
                  <Typography color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ScheduleIcon fontSize="small" /> {c.time}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2 }}>
                  <Button variant="contained" size="small" onClick={() => { add(c); openDrawer(); }}>Enroll · {formatINR(c.price)}</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: '#fff', py: 10 }}>
        <Container>
          <SectionTitle eyebrow="PRICING" title="Simple monthly plans" subtitle="No hidden fees. Cancel anytime." />
          <Grid container spacing={3} alignItems="stretch">
            {plans.map((p) => (
              <Grid item xs={12} md={4} key={p.n}>
                <Paper sx={{ p: 4, height: '100%', textAlign: 'center', border: p.hot ? '2px solid #d81b60' : '1px solid #eee', boxShadow: p.hot ? '0 16px 40px rgba(216,27,96,.2)' : 'none' }}>
                  {p.hot && <Chip label="Most popular" color="primary" size="small" sx={{ mb: 1 }} />}
                  <Typography variant="h6" fontWeight={700}>{p.n}</Typography>
                  <Typography variant="h3" color="primary" sx={{ my: 1 }}>{p.p}<Typography component="span" color="text.secondary"> /mo</Typography></Typography>
                  <List>
                    {p.f.map((x) => (
                      <ListItem key={x} disableGutters sx={{ justifyContent: 'center' }}>
                        <ListItemIcon sx={{ minWidth: 32 }}><CheckCircleIcon color="primary" fontSize="small" /></ListItemIcon>
                        <ListItemText primary={x} sx={{ flex: 'none' }} />
                      </ListItem>
                    ))}
                  </List>
                  <Button variant={p.hot ? 'contained' : 'outlined'} component={RouterLink} to="/contact">Get Started</Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
}
