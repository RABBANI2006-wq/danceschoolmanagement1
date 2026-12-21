// Custom error hierarchy: every error carries a machine-readable `code`
// so the UI can react to *what* failed instead of parsing message strings.
export class AppError extends Error {
  constructor(message, { code = 'APP_ERROR', status, cause } = {}) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.status = status;
    if (cause) this.cause = cause;
  }
}

export class NetworkError extends AppError {
  constructor(message = 'Network request failed', opts = {}) {
    super(message, { code: 'NETWORK_ERROR', status: 503, ...opts });
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Invalid input', fields = {}) {
    super(message, { code: 'VALIDATION_ERROR', status: 422 });
    this.fields = fields;
  }
}

export class NotFoundError extends AppError {
  constructor(resource = 'Resource') {
    super(`${resource} was not found`, { code: 'NOT_FOUND', status: 404 });
  }
}

// Convert any thrown value into a friendly, user-facing sentence.
export function toUserMessage(err) {
  if (err instanceof ValidationError) {
    const fields = Object.keys(err.fields || {});
    return fields.length ? `Please fix: ${fields.join(', ')}.` : err.message;
  }
  if (err instanceof NetworkError) return 'We could not reach the server. Check your connection and try again.';
  if (err instanceof NotFoundError) return err.message;
  if (err instanceof AppError) return err.message;
  return 'Something unexpected happened. Please try again.';
}

// Retry an async function with linear back-off.
export async function withRetry(fn, { retries = 2, delayMs = 400, onRetry } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      if (attempt === retries) break;
      onRetry?.(err, attempt + 1);
      await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
    }
  }
  throw lastError;
}
