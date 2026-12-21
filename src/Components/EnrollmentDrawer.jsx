import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Divider, Drawer, IconButton, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useEnrollment } from '../store/enrollment/EnrollmentContext';
import { formatINR } from '../data/classes';

// Global enrollment cart – driven entirely by Context API + useReducer.
export default function EnrollmentDrawer() {
  const { items, total, drawerOpen, closeDrawer, add, decrement, remove, clear } = useEnrollment();

  return (
    <Drawer anchor="right" open={drawerOpen} onClose={closeDrawer}>
      <Box sx={{ width: { xs: 300, sm: 380 }, p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Typography variant="h6" fontWeight={800}>Your enrollment</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Monthly seats you have picked
        </Typography>
        <Divider />

        {items.length === 0 ? (
          <Typography color="text.secondary" sx={{ my: 4, textAlign: 'center' }}>
            No classes yet. Pick one from the Classes page.
          </Typography>
        ) : (
          <List sx={{ flexGrow: 1, overflow: 'auto' }}>
            {items.map((i) => (
              <ListItem key={i.id} disableGutters secondaryAction={
                <IconButton aria-label={`Remove ${i.title}`} onClick={() => remove(i.id)}><DeleteOutlineIcon /></IconButton>
              }>
                <ListItemText
                  primary={i.title}
                  secondary={
                    <Stack direction="row" alignItems="center" spacing={0.5} component="span">
                      <IconButton size="small" aria-label="fewer seats" onClick={() => decrement(i.id)}><RemoveIcon fontSize="inherit" /></IconButton>
                      <b>{i.seats}</b>
                      <IconButton size="small" aria-label="more seats" onClick={() => add(i)}><AddIcon fontSize="inherit" /></IconButton>
                      <span>× {formatINR(i.price)}</span>
                    </Stack>
                  }
                  secondaryTypographyProps={{ component: 'div' }}
                />
              </ListItem>
            ))}
          </List>
        )}

        <Divider />
        <Stack direction="row" justifyContent="space-between" sx={{ my: 2 }}>
          <Typography fontWeight={700}>Total / month</Typography>
          <Typography fontWeight={800} color="primary">{formatINR(total)}</Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" fullWidth component={RouterLink} to="/contact" onClick={closeDrawer} disabled={!items.length}>
            Continue
          </Button>
          <Button variant="outlined" onClick={clear} disabled={!items.length}>Clear</Button>
        </Stack>
      </Box>
    </Drawer>
  );
}
