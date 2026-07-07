import { StyledVDivider } from './styles';

export interface VDividerProps {
  height: number;
}

/** Drop-in replacement for `<span className="vr" style={{ height }} />`. */
export function VDivider({ height }: VDividerProps) {
  return <StyledVDivider $height={height} />;
}
