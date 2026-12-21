import bollywood from '../Assets/Images/bollywood.jpg';
import hiphop from '../Assets/Images/hiphop.jpg';
import kathak from '../Assets/Images/kathak.jpg';
import contemporary from '../Assets/Images/contemporary.jpg';
import studio from '../Assets/Images/studio.jpg';
import smoke from '../Assets/Images/gallery-smoke.jpg';

// Core classes shown on the public Classes page.
export const classes = [
  { id: 'bollywood', title: 'Bollywood', style: 'Fusion', img: bollywood, level: 'All levels', time: 'Mon & Wed, 6 PM', price: 1200 },
  { id: 'hiphop', title: 'Hip Hop', style: 'Street', img: hiphop, level: 'Beginner – Advanced', time: 'Tue & Thu, 7 PM', price: 1400 },
  { id: 'kathak', title: 'Kathak', style: 'Classical', img: kathak, level: 'All levels', time: 'Sat, 10 AM', price: 1300 },
  { id: 'contemporary', title: 'Contemporary', style: 'Modern', img: contemporary, level: 'Intermediate', time: 'Fri, 6 PM', price: 1500 },
];

// Extra workshops that only exist in the "server" catalog (Redux Toolkit demo).
export const workshops = [
  { id: 'freestyle', title: 'Freestyle Jam', style: 'Street', img: smoke, level: 'Intermediate', time: 'Sun, 5 PM', price: 900 },
  { id: 'showcase', title: 'Showcase Rehearsal', style: 'Fusion', img: studio, level: 'All levels', time: 'Sun, 11 AM', price: 1000 },
];

export const catalog = [...classes, ...workshops];
export const styles = ['All', ...Array.from(new Set(catalog.map((c) => c.style)))];

export const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`;
