export const artwork = {
  logo: '/assets/ui/logos/main_logo.png',
  play: '/assets/ui/buttons/play_button.png',
  continue: '/assets/ui/buttons/continue_button.png',
  settings: '/assets/ui/buttons/settings_button.png',
  about: '/assets/ui/buttons/about_button.png',
  planet: '/assets/sprites/environment/planet.png',
  ship: '/assets/sprites/ships/ship.png',
} as const;

export type MenuAction = 'play' | 'continue' | 'settings' | 'about';
export type AudioCue = 'music' | 'ambient' | 'hover' | 'click' | 'transition' | 'environment';
export const audioFiles: Partial<Record<AudioCue, string>> = {};
