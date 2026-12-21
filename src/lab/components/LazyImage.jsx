import { useEffect, useRef, useState } from 'react';
import { Box, Skeleton } from '@mui/material';

// Only sets the real `src` once the element scrolls near the viewport.
export default function LazyImage({ src, alt, height = 200, onLoadStart }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          onLoadStart?.();
          observer.disconnect(); // one-shot: stop observing once loaded
        }
      },
      { rootMargin: '80px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [onLoadStart]);

  return (
    <Box ref={ref} sx={{ position: 'relative', height, borderRadius: 2, overflow: 'hidden', bgcolor: '#eee' }}>
      {!loaded && <Skeleton variant="rectangular" height={height} sx={{ position: 'absolute', inset: 0 }} />}
      {visible && (
        <Box
          component="img" src={src} alt={alt} onLoad={() => setLoaded(true)}
          sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: loaded ? 1 : 0, transition: 'opacity .5s' }}
        />
      )}
    </Box>
  );
}
