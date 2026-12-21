import { Component } from 'react';
import { Alert, AlertTitle, Button, Box } from '@mui/material';

// Error boundaries must be class components: they catch render-time errors in
// their children so one broken widget can't blank the whole page.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // In production this is where you'd send the error to Sentry / LogRocket.
    console.error('[ErrorBoundary]', error, info.componentStack);
    this.props.onError?.(error, info);
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <Box sx={{ my: 2 }}>
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={this.reset}>Try again</Button>}>
          <AlertTitle>{this.props.title || 'This section crashed'}</AlertTitle>
          {error.message}
        </Alert>
      </Box>
    );
  }
}
