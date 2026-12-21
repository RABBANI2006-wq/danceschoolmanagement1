import { useState } from 'react';
import { Link as RouterLink, NavLink } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Box,
  Drawer, List, ListItemButton, ListItemText, Badge, Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useEnrollment } from '../store/enrollment/EnrollmentContext';
import { selectFavoriteCount, useFavoritesStore } from '../store/useFavoritesStore';

const links = [
  { label: 'Home', to: '/home' },
  { label: 'Main menu', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Classes', to: '/classes' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Lab', to: '/lab' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count, openDrawer } = useEnrollment();          // Context API + useReducer
  const favorites = useFavoritesStore(selectFavoriteCount); // Zustand

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "rgba(21,15,36,.92)", backdropFilter: "blur(8px)" }}>
      <Toolbar>
        <MusicNoteIcon sx={{ mr: 1 }} />
        <Typography variant="h6" component={RouterLink} to="/home"
          sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none', fontWeight: 700 }}>
          Dance School
        </Typography>

        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          {links.map((l) => (
            <Button key={l.to} component={NavLink} to={l.to} color="inherit"
              sx={{ mx: 0.5, '&.active': { color: '#ff80ab' } }}>
              {l.label}
            </Button>
          ))}
        </Box>

        <Tooltip title="Favourite classes">
          <IconButton color="inherit" component={RouterLink} to="/lab/state" aria-label="favourite classes">
            <Badge badgeContent={favorites} color="primary" showZero={false}><FavoriteBorderIcon /></Badge>
          </IconButton>
        </Tooltip>
        <Tooltip title="Your enrollment">
          <IconButton color="inherit" onClick={openDrawer} aria-label="open enrollment cart">
            <Badge badgeContent={count} color="primary" showZero={false}><ShoppingBagOutlinedIcon /></Badge>
          </IconButton>
        </Tooltip>

        <IconButton color="inherit" edge="end" onClick={() => setOpen(true)}
          sx={{ display: { md: 'none' } }} aria-label="menu">
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 220 }}>
          {links.map((l) => (
            <ListItemButton key={l.to} component={NavLink} to={l.to} onClick={() => setOpen(false)}>
              <ListItemText primary={l.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
