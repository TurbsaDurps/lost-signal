import { artwork, type MenuAction } from '../config/assets';
import { MenuButton } from './MenuButton';

export class LogoStack {
  readonly element = document.createElement('nav');
  readonly resume: HTMLButtonElement;

  constructor(hover: () => void, activate: (action: MenuAction) => void) {
    this.element.className = 'logo-stack';
    this.element.setAttribute('aria-label', 'Main menu');
    const title = new Image(133, 77);
    title.className = 'logo';
    title.alt = 'Lost Signal';
    title.src = artwork.logo;
    title.draggable = false;
    this.element.append(title);
    const buttons = (['play', 'continue', 'settings', 'about'] as const).map(action => {
      const button = new MenuButton(action, hover, () => activate(action)).element;
      this.element.append(button);
      return button;
    });
    this.resume = buttons[1];
    this.element.onkeydown = event => {
      if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const enabled = buttons.filter(button => !button.disabled);
      const index = enabled.indexOf(document.activeElement as HTMLButtonElement);
      enabled[(index + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length].focus();
    };
  }
}
