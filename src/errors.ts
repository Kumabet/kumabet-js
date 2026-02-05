/**
 * Kumabet Errors
 * Brand-voiced error handling for the streets.
 */

export interface KumabetErrorData {
  error: string;
  title: string;
  detail: string;
  suggestion?: string;
}

export class KumabetError extends Error {
  public readonly error: string;
  public readonly title: string;
  public readonly detail: string;
  public readonly suggestion?: string;

  constructor(data: KumabetErrorData) {
    super(`${data.title}: ${data.detail}`);
    this.name = 'KumabetError';
    this.error = data.error;
    this.title = data.title;
    this.detail = data.detail;
    this.suggestion = data.suggestion;
  }
}

export class EmptyBowlError extends KumabetError {
  constructor(data: KumabetErrorData) {
    super(data);
    this.name = 'EmptyBowlError';
  }
}

export class MarketClosedError extends KumabetError {
  constructor(data: KumabetErrorData) {
    super(data);
    this.name = 'MarketClosedError';
  }
}

export class AuthenticationError extends KumabetError {
  constructor(data: KumabetErrorData) {
    super(data);
    this.name = 'AuthenticationError';
  }
}

export class RateLimitError extends KumabetError {
  constructor(data: KumabetErrorData) {
    super(data);
    this.name = 'RateLimitError';
  }
}

export class NotFoundError extends KumabetError {
  constructor(data: KumabetErrorData) {
    super(data);
    this.name = 'NotFoundError';
  }
}

export class ServerError extends KumabetError {
  constructor(data: KumabetErrorData) {
    super(data);
    this.name = 'ServerError';
  }
}

// Error code to exception class mapping
const ERROR_MAP: Record<string, typeof KumabetError> = {
  empty_bowl: EmptyBowlError,
  missed_it: MarketClosedError,
  who_dis: AuthenticationError,
  no_collar: AuthenticationError,
  invalid_key: AuthenticationError,
  slow_down: RateLimitError,
  not_found: NotFoundError,
};

export function createException(data: KumabetErrorData): KumabetError {
  const ErrorClass = ERROR_MAP[data.error] ?? KumabetError;
  return new ErrorClass(data);
}
