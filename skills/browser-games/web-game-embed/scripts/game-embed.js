// Loads a game only when asked, pauses it when unseen, survives a graphics reset, cleans up on close.

export function embedGame(host, { load, save, onEnd = () => {}, title = 'Play' }) {
  let run = 0;          // changes whenever the current game stops being current
  let attempt = 0;
  let game = null;
  let stage = null;
  let state = 'idle';   // idle | loading | playing | paused | crashed | failed

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'game-embed-button';
  button.addEventListener('click', () => (state === 'paused' ? resume() : start()));
  host.append(button);

  const labels = { idle: title, loading: 'Loading…', paused: 'Resume', crashed: 'Resume', failed: 'Try again' };
  function show(next) {
    state = next;
    host.dataset.gameState = next;
    button.hidden = next === 'playing';
    button.disabled = next === 'loading';
    button.textContent = labels[next] ?? '';
  }

  function drop() {
    run++;              // set first: destroy() may itself trigger graphics or message events
    const old = game;
    game = null;
    try { old?.destroy(); } catch (e) { console.error(e); }
    stage?.remove();
    stage = null;
  }

  async function start() {
    if (state === 'loading' || state === 'playing') return;
    drop();
    const mine = run;
    show('loading');
    try {
      const mount = await load(attempt++);
      if (mine !== run) return;            // closed while loading
      stage = document.createElement('div');
      stage.className = 'game-embed-stage';
      host.append(stage);
      const made = await mount(stage, {
        save,
        end: (result) => { if (mine === run) onEnd(result); },
        crashed: () => { if (mine === run) crash(); },
      });
      if (mine !== run) { made.destroy(); return; }
      game = made;
      show('playing');
      if (document.hidden) pause();
    } catch (e) {
      if (mine !== run) return;
      console.error(e);
      drop();
      show('failed');
    }
  }

  function pause() { if (state === 'playing') { game.pause(); show('paused'); } }
  function resume() { if (state === 'paused') { show('playing'); game.resume(); } }
  function crash() { drop(); show('crashed'); }
  function close() { const had = state !== 'idle'; drop(); show('idle'); if (had) button.focus(); }

  // webglcontextlost does not bubble, but an ancestor can catch it in the capture phase.
  const onLost = (e) => { if (stage?.contains(e.target)) { e.preventDefault(); crash(); } };
  const onHide = () => { if (document.hidden) pause(); };
  const seen = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); });
  host.addEventListener('webglcontextlost', onLost, true);
  document.addEventListener('visibilitychange', onHide);
  seen.observe(host);
  show('idle');

  return {
    start, pause, resume, close,
    get state() { return state; },
    remove() {
      drop();
      seen.disconnect();
      host.removeEventListener('webglcontextlost', onLost, true);
      document.removeEventListener('visibilitychange', onHide);
      button.remove();
    },
  };
}

// For your own finished single-file games on the same origin. Removing the frame frees everything in it.
export function frameGame(url, title) {
  return async (stage, { end, crashed }) => {
    // A frame fires "load" even for a 404 page, so check the file first.
    const found = await fetch(url, { method: 'HEAD' });
    if (!found.ok) throw new Error(`Game file: ${found.status}`);
    const frame = document.createElement('iframe');
    const origin = new URL(url, location.href).origin;
    const send = (type) => frame.contentWindow?.postMessage({ type }, origin);
    const onMessage = (e) => {
      if (e.source !== frame.contentWindow || e.origin !== origin) return;
      if (e.data?.type === 'game:end') end(e.data.result);
      if (e.data?.type === 'game:crashed') crashed();
    };
    frame.title = title;
    frame.allow = 'autoplay; fullscreen; gamepad';
    const loaded = new Promise((done) => frame.addEventListener('load', done, { once: true }));
    addEventListener('message', onMessage);
    frame.src = url;
    stage.append(frame);
    await Promise.race([loaded, new Promise((done) => setTimeout(done, 15_000))]);
    frame.focus();
    return {
      pause: () => send('game:pause'),
      resume: () => { send('game:resume'); frame.focus(); },
      destroy: () => { removeEventListener('message', onMessage); frame.remove(); },
    };
  };
}

// Progress on this device only. Players can edit it, so never base a reward on it.
export function makeSave(name, { version, fresh, migrate = () => null }) {
  const key = `game:${name}`;
  let memory = null;   // used when storage is blocked or full
  const read = (k) => {
    try {
      const box = JSON.parse(localStorage.getItem(k));
      if (!box || typeof box !== 'object' || box.data == null) return null;
      return box.v === version ? box.data : migrate(box.data, box.v);
    } catch { return null; }
  };
  return {
    load: () => memory ?? read(key) ?? read(`${key}:backup`) ?? structuredClone(fresh),
    store(data) {
      try {
        // Only a readable save may replace the backup.
        if (read(key) != null) localStorage.setItem(`${key}:backup`, localStorage.getItem(key));
        localStorage.setItem(key, JSON.stringify({ v: version, data }));
        memory = null;
        return true;
      } catch { memory = structuredClone(data); return false; }
    },
  };
}
