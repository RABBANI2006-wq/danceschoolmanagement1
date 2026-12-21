import { useState } from 'react';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';

export default function CodeBlock({ code, title, language = 'js' }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard may be blocked – ignore */
    }
  };

  return (
    <Box sx={{ borderRadius: 2, overflow: 'hidden', bgcolor: '#14101f', color: '#e8e3f5', border: '1px solid #2b2342' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 0.75, bgcolor: '#1d1730', borderBottom: '1px solid #2b2342' }}>
        <Box sx={{ display: 'flex', gap: 0.7, mr: 1.5 }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />)}
        </Box>
        <Typography variant="caption" sx={{ flexGrow: 1, opacity: 0.75, fontFamily: 'monospace' }}>{title || language}</Typography>
        <Tooltip title={copied ? 'Copied!' : 'Copy'}>
          <IconButton size="small" onClick={copy} sx={{ color: 'inherit' }} aria-label="copy code">
            {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Box>
      <Box component="pre" sx={{ m: 0, p: 2, overflowX: 'auto', fontSize: 13, lineHeight: 1.65, fontFamily: '"Fira Code", Consolas, Menlo, monospace' }}>
        <code>{code}</code>
      </Box>
    </Box>
  );
}
