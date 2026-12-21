import { Container, ImageList, ImageListItem, ImageListItemBar, useMediaQuery, useTheme } from '@mui/material';
import PageHero from '../Components/PageHero';
import hero from '../Assets/Images/hero.jpg';
import bollywood from '../Assets/Images/bollywood.jpg';
import hiphop from '../Assets/Images/hiphop.jpg';
import kathak from '../Assets/Images/kathak.jpg';
import contemporary from '../Assets/Images/contemporary.jpg';
import studio from '../Assets/Images/studio.jpg';
import smoke from '../Assets/Images/gallery-smoke.jpg';

const items = [
  { img: bollywood, title: 'Bollywood' },
  { img: hiphop, title: 'Hip Hop' },
  { img: kathak, title: 'Kathak' },
  { img: contemporary, title: 'Contemporary' },
  { img: studio, title: 'Our Studio' },
  { img: smoke, title: 'Showcase' },
];

export default function Gallerypage() {
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <>
      <PageHero title="Gallery" subtitle="Moments from our studio and stage" image={hero} />
      <Container sx={{ py: 10 }}>
        <ImageList cols={isSm ? 1 : 3} gap={16}>
          {items.map((i) => (
            <ImageListItem key={i.title} sx={{ borderRadius: 3, overflow: 'hidden', boxShadow: '0 8px 30px rgba(60,20,90,.15)', '& img': { transition: 'transform .5s' }, '&:hover img': { transform: 'scale(1.08)' } }}>
              <img src={i.img} alt={i.title} loading="lazy" style={{ height: 260, objectFit: 'cover' }} />
              <ImageListItemBar title={i.title} />
            </ImageListItem>
          ))}
        </ImageList>
      </Container>
    </>
  );
}
