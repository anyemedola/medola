import type { InputHTMLAttributes } from 'react';
import { StyledInput } from './styles';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Strips border/background — used when the input lives inside a pill-shaped Card. */
  borderless?: boolean;
}

/** Drop-in replacement for `<input className="input">` / `<input className="hero-input">`. */
export function Input({ borderless = false, ...rest }: InputProps) {
  return <StyledInput $borderless={borderless} {...rest} />;
}
