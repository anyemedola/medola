import type { ReactNode } from 'react';
import type { ButtonProps as MuiButtonProps } from '@mui/material/Button';
import { StyledButton, type ButtonSize, type ButtonVariant } from './styles';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant' | 'size' | 'color'> {
  /** Mirrors the old `.btn-primary` / `.btn-ghost` / `.btn-dark` classes. */
  variant?: ButtonVariant;
  /** Mirrors the old `.btn-sm` / (default) / `.btn-lg` classes. */
  size?: ButtonSize;
  children?: ReactNode;
}

/**
 * Drop-in replacement for `<button className="btn btn-{variant} btn-{size}">`.
 * Built on MUI's Button, styled through the styled-components engine.
 */
export function Button({ variant = 'primary', size = 'md', children, ...rest }: ButtonProps) {
  return (
    <StyledButton $variant={variant} $size={size} disableRipple disableElevation {...rest}>
      {children}
    </StyledButton>
  );
}
