import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { LinearProgress, Stack } from '@mui/material';
import SectionTitle from '../../Components/SectionTitle';
import Snippet from '../components/Snippet';
import { topics } from '../topics';

// One generic page renders every topic: the demo module is lazy-loaded by route param.
export default function TopicPage() {
  const { topic } = useParams();
  const meta = topics[topic];
  const [sections, setSections] = useState(null);

  useEffect(() => {
    setSections(null);
    meta?.load().then((m) => setSections(m.default));
  }, [meta]);

  if (!meta) return <Navigate to="/lab" replace />;
  return (
    <>
      <SectionTitle eyebrow={meta.eyebrow} title={meta.title} subtitle={meta.blurb} />
      {!sections ? <LinearProgress /> : (
        <Stack spacing={4}>{sections.map((s) => <Snippet key={s.title} file={`${topic}.js`} {...s} />)}</Stack>
      )}
    </>
  );
}
