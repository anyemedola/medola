export class GeoLocation {
  constructor(
    public readonly label: string,
    public readonly lat: number,
    public readonly lng: number,
    public readonly countryCode?: string,
  ) {}
}
