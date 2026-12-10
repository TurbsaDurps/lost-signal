import { artwork, type MenuAction } from '../config/assets';

export class MenuButton {
  readonly element = document.createElement('button');

  constructor(action: MenuAction, hover: () => void, activate: () => void) {
    const label = action[0].toUpperCase() + action.slice(1);
    const button = this.element;
    button.type = 'button';
    button.className = 'art-button';
    button.setAttribute('aria-label', label);
    const image = new Image(72, 19);
    image.alt = '';
    image.draggable = false;
    image.src = artwork[action];
    button.append(image);
    button.onpointerenter = () => { if (!button.disabled) hover(); };
    button.onfocus = () => { if (button.matches(':focus-visible')) hover(); };
    button.onclick = activate;
  }
}
