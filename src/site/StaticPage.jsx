import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { enhance } from './formHandling';
import initDemo from './formDemo';

// Loads the page's own stylesheet only while it is open, so it never leaks into the MUI app.
export default function StaticPage({ css, bodyClass, title, demo, children }) {
  const ref = useRef(null);
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `${process.env.PUBLIC_URL}/css/${css}` });
    link.onload = link.onerror = () => setReady(true);
    document.head.appendChild(link);
    document.title = title;
    document.body.className = bodyClass;
    document.getElementById('root').style.display = 'contents';
    return () => {
      link.remove();
      document.body.className = '';
      document.getElementById('root').style.display = '';
      setReady(false);
    };
  }, [css, bodyClass, title]);

  useEffect(() => {
    if (!ready) return undefined;
    const cleanups = [...ref.current.querySelectorAll('form')].map((form) => {
      const action = form.getAttribute('data-to');
      if (action.startsWith('#')) {
        const stay = (e) => { e.preventDefault(); form.reset(); };
        form.addEventListener('submit', stay);
        return () => form.removeEventListener('submit', stay);
      }
      return enhance(form, () => navigate(action));
    });
    if (demo) cleanups.push(initDemo());
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    return () => cleanups.forEach((fn) => fn && fn());
  }, [ready, demo, navigate]);

  return ready ? <div ref={ref} style={{ display: 'contents' }}>{children}</div> : null;
}
