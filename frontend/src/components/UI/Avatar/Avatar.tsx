import { Icon } from '../Icon/Icon';
import { StyledAvatar } from './styles';

/** Medola's AI-assistant avatar — used next to every chat bubble from `who: 'ai'`. */
export function Avatar() {
  return (
    <StyledAvatar variant="rounded">
      <Icon name="sparkle" size={18} color="#fff" />
    </StyledAvatar>
  );
}
