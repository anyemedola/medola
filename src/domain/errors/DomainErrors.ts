export class DomainError extends Error {}

export class CurrencyMismatchError extends DomainError {
  constructor(expected: string, actual: string) {
    super(`Currency mismatch: expected ${expected}, got ${actual}`);
  }
}

export class BudgetExceededError extends DomainError {
  constructor(overBy: string) {
    super(`Budget exceeded by ${overBy}`);
  }
}

export class NoRouteFoundError extends DomainError {
  constructor(origin: string, destination: string) {
    super(`No route found between ${origin} and ${destination}`);
  }
}
