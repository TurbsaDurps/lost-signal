import { SettingsManager as settings } from '../managers/SettingsManager';

declare const __GAME_VERSION__: string;

export function openOverlay(kind: 'settings' | 'about', onBack: () => void) {
  const dialog = document.createElement('dialog');
  const title = document.createElement('h1');
  title.id = 'overlay-title';
  title.textContent = kind === 'settings' ? 'Settings' : 'Lost Signal';
  dialog.setAttribute('aria-labelledby', title.id);
  dialog.append(title);
  const listeners = new AbortController();
  if (kind === 'settings') {
    for (const [key, label] of [['master', 'Master volume'], ['music', 'Music volume'], ['effects', 'Sound effects volume']] as const) {
      const row = document.createElement('label');
      const value = document.createElement('output');
      const input = document.createElement('input');
      input.type = 'range';
      input.min = '0';
      input.max = '100';
      input.value = String(Math.round(settings.values[key] * 100));
      input.setAttribute('aria-label', label);
      value.textContent = input.value + '%';
      input.oninput = () => {
        settings.set(key, Number(input.value) / 100);
        value.textContent = input.value + '%';
      };
      row.append(label, value, input);
      dialog.append(row);
    }
    for (const [key, label] of [['fullscreen', 'Fullscreen'], ['reducedMotion', 'Reduced motion']] as const) {
      const row = document.createElement('label');
      row.className = 'switch-row';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = key === 'fullscreen' ? !!document.fullscreenElement : settings.values[key];
      if (key === 'fullscreen') {
        input.disabled = !document.fullscreenEnabled;
        document.addEventListener('fullscreenchange', () => { input.checked = !!document.fullscreenElement; }, { signal: listeners.signal });
      }
      input.onchange = async () => {
        if (key === 'reducedMotion') { settings.set(key, input.checked); return; }
        try {
          if (input.checked) await document.documentElement.requestFullscreen();
          else if (document.fullscreenElement) await document.exitFullscreen();
        } catch { input.checked = !!document.fullscreenElement; }
        settings.set('fullscreen', !!document.fullscreenElement);
      };
      row.append(label, input);
      dialog.append(row);
    }
  } else {
    for (const line of [`Development version ${__GAME_VERSION__}`, 'Developer · [Pending]', 'Copyright · [Pending]']) {
      const p = document.createElement('p');
      p.textContent = line;
      dialog.append(p);
    }
  }
  const back = document.createElement('button');
  back.className = 'text-button';
  back.textContent = 'Back';
  back.onclick = () => dialog.close();
  dialog.append(back);
  dialog.onclose = () => { listeners.abort(); dialog.remove(); onBack(); };
  document.querySelector('#interface')!.append(dialog);
  dialog.showModal();
  return dialog;
}
