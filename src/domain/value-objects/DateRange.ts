export class DateRange {
  constructor(
    public readonly start: Date,
    public readonly end: Date,
  ) {}

  get nights(): number {
    return Math.round((this.end.getTime() - this.start.getTime()) / 86_400_000);
  }

  get days(): number {
    return this.nights + 1;
  }

  includes(date: Date): boolean {
    return date >= this.start && date <= this.end;
  }
}
