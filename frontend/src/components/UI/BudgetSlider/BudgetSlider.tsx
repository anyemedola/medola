import { SliderCaption, SliderCaptionRow, StyledSlider } from './styles';

export interface BudgetSliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  /** Left/right captions under the track, e.g. "$1,200 pp" and "$342/night". */
  leftCaption?: string;
  rightCaption?: string;
}

/**
 * Drop-in replacement for the raw `<input type="range" className="slider">` used
 * in ChatPage's "Refine the brief" panel — same value/onChange contract, MUI Slider underneath.
 */
export function BudgetSlider({ value, min, max, step = 50, onChange, leftCaption, rightCaption }: BudgetSliderProps) {
  return (
    <div>
      <StyledSlider
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(_, v) => onChange(Array.isArray(v) ? v[0] : v)}
      />
      {(leftCaption || rightCaption) && (
        <SliderCaptionRow>
          <SliderCaption>{leftCaption}</SliderCaption>
          <SliderCaption>{rightCaption}</SliderCaption>
        </SliderCaptionRow>
      )}
    </div>
  );
}
