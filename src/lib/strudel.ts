export const sketchEndpoint = 'https://strudel.cargobay.dev/sketch';

type Sketch = { code: string; id: string | null };

export async function fetchSketch(endpoint = sketchEndpoint): Promise<Sketch | null> {
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error('Sketch unavailable');
  const track = await response.json();
  if (typeof track?.code !== 'string' || !track.code.trim()) return null;
  const id = typeof track.id === 'string' && /^[A-Za-z0-9]{22}$/.test(track.id) ? track.id : null;
  return { code: track.code, id };
}

export function renderSketch(section: HTMLElement, track: Sketch) {
  const player = section.querySelector<HTMLIFrameElement>('[data-player]')!;
  player.hidden = !track.id;
  if (track.id) player.src = 'https://open.spotify.com/embed/track/' + track.id;
  else player.removeAttribute('src');
  const bytes = new TextEncoder().encode(track.code);
  const encoded = btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''));
  section.querySelector<HTMLIFrameElement>('[data-editor]')!.src =
    'https://strudel.cc/#' + encodeURIComponent(encoded);
  section.hidden = false;
}
