// Kitchen timers for the step-by-step mode (Sprint 4; Mariam asked at Reviews 2 and 3). The step's
// minutes start one with a tap. Timers belong to the page, not to the step: they keep running when
// the step changes or the step-by-step closes, and one strip shows them wherever the person is.
// A page cannot ring while the phone is locked, so the strip says to keep the screen on.
import { h, mountChildren, setText } from '../dom.js';
import { iconEl } from './icons.js';

const TICK_MS = 500;
/** Longer waits (a marinade, an overnight chill) are not something to stand by the phone for. */
export const MAX_TIMER_MIN = 180;
// A phone may reload the page while the pot is on, so running timers are kept on the device.
const STORE_KEY = 'katori.timers';
const FORGET_MS = 60 * 60000; // a timer that ended over an hour ago is old news

let timers = []; // { id, title, label, what, endsAt, done }
let nextId = 1;
let ticking = null;
let audio = null;
let strip = null;
const listeners = new Set();

/** 65 -> "1:05"; 3725 -> "1:02:05". Seconds are rounded up, so 0:00 means time's up. */
export function clockText(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const pad = (n) => String(n).padStart(2, '0');
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  return hours ? `${hours}:${pad(minutes)}:${pad(s % 60)}` : `${minutes}:${pad(s % 60)}`;
}

/** True when a step's minutes can be timed. */
export function canTime(minutes) {
  return Number.isFinite(minutes) && minutes > 0 && minutes <= MAX_TIMER_MIN;
}

/** The running or finished timer of one step, or null. */
export function timerFor(title, label) {
  return timers.find((t) => t.title === title && t.label === label) ?? null;
}

/** Called when a timer starts, ends or is removed. @returns {() => void} unsubscribe */
export function onTimersChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function remember() {
  try {
    if (!timers.length) localStorage.removeItem(STORE_KEY);
    else {
      const kept = timers.map(({ title, label, what, endsAt }) => ({ title, label, what, endsAt }));
      localStorage.setItem(STORE_KEY, JSON.stringify(kept));
    }
  } catch {
    // no storage: the timers last as long as the page
  }
}

/** Once at start: brings back the timers that were running when the page went away. */
export function restoreTimers() {
  if (timers.length) return;
  try {
    const kept = JSON.parse(localStorage.getItem(STORE_KEY) ?? '[]');
    timers = (Array.isArray(kept) ? kept : [])
      .filter(
        (t) =>
          typeof t?.title === 'string' &&
          typeof t.label === 'string' &&
          Number.isFinite(t.endsAt) &&
          t.endsAt > Date.now() - FORGET_MS &&
          t.endsAt <= Date.now() + MAX_TIMER_MIN * 60000,
      )
      .map(({ title, label, what, endsAt }) => ({
        id: nextId++,
        title,
        label,
        what: typeof what === 'string' ? what : title,
        endsAt,
        done: false,
      }));
  } catch {
    timers = [];
  }
  if (!timers.length) return;
  ticking ??= setInterval(tick, TICK_MS);
  changed();
}

/**
 * Starts the timer of one step; `what` says which job it is ("Bake for 20 minutes…"). Call it from
 * a tap: browsers allow sound only then.
 */
export function startTimer({ title, label, what = title, minutes }) {
  if (!canTime(minutes)) return;
  timers = timers.filter((t) => !(t.title === title && t.label === label));
  timers.push({
    id: nextId++,
    title,
    label,
    what,
    endsAt: Date.now() + minutes * 60000,
    done: false,
  });
  try {
    audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
    audio.resume?.()?.catch?.(() => {});
  } catch {
    audio = null; // no sound here: the strip and the vibration still tell
  }
  ticking ??= setInterval(tick, TICK_MS);
  changed();
}

export function stopTimer(id) {
  timers = timers.filter((t) => t.id !== id);
  changed();
}

function changed() {
  if (!timers.length && ticking !== null) {
    clearInterval(ticking);
    ticking = null;
  }
  remember();
  renderStrip();
  for (const fn of listeners) fn();
}

function tick() {
  const over = timers.filter((t) => !t.done && Date.now() >= t.endsAt);
  if (over.length) {
    for (const t of over) t.done = true;
    ring();
    changed();
    return;
  }
  place();
  for (const t of timers) if (!t.done) setText(t.clock, clockText((t.endsAt - Date.now()) / 1000));
}

function ring() {
  try {
    navigator.vibrate?.([400, 200, 400, 200, 400]);
  } catch {
    // not allowed here
  }
  if (!audio) return;
  try {
    // Four double beeps over six seconds: long enough to hear from the sink.
    for (let i = 0; i < 8; i += 1) {
      const at = audio.currentTime + Math.floor(i / 2) * 1.6 + (i % 2) * 0.3;
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = 880;
      volume.gain.setValueAtTime(0.0001, at);
      volume.gain.exponentialRampToValueAtTime(0.4, at + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
      tone.connect(volume).connect(audio.destination);
      tone.start(at);
      tone.stop(at + 0.25);
    }
  } catch {
    // no sound here
  }
}

/**
 * The strip lives in the step-by-step's own place when it is open, at the foot of any other open
 * card or sheet (in line, so it never covers the food list), else over the page.
 */
function place() {
  const top = [...document.querySelectorAll('dialog[open]')].at(-1);
  const own = top?.querySelector('[data-timer-slot]');
  const slot = own ?? top?.querySelector('.dlg-panel') ?? top ?? document.body;
  if (strip.parentNode !== slot) slot.append(strip);
  strip.classList.toggle('cook-timers--floating', slot === document.body);
  strip.classList.toggle('cook-timers--foot', !own && slot !== document.body);
}

function renderStrip() {
  if (!timers.length) {
    strip?.remove();
    strip = null;
    return;
  }
  strip ??= h('section', {
    class: 'cook-timers',
    'aria-label': 'Kitchen timers',
    'data-testid': 'cook-timers',
  });
  const row = (t) => {
    t.clock = h('span', { class: 'cook-timer-clock', role: 'timer' });
    setText(t.clock, t.done ? 'Time’s up' : clockText((t.endsAt - Date.now()) / 1000));
    return h(
      'li',
      { class: ['cook-timer', t.done ? 'cook-timer--done' : null], 'data-testid': 'cook-timer' },
      iconEl('clock', 20),
      h(
        'span',
        { class: 'cook-timer-text' },
        t.clock,
        h('span', { class: 'cook-timer-what' }, `${t.label}: ${t.what}`),
      ),
      h(
        'button',
        {
          type: 'button',
          class: 'btn btn-quiet cook-timer-stop',
          'aria-label': `${t.done ? 'Clear' : 'Stop'} the timer for ${t.label}, ${t.title}`,
          onclick: () => stopTimer(t.id),
        },
        t.done ? 'OK' : 'Stop',
      ),
    );
  };
  const done = timers.filter((t) => t.done);
  mountChildren(
    strip,
    h('ul', { class: 'cook-timer-list', role: 'list' }, timers.map(row)),
    // Spoken once, when it happens; the ticking clock is never read out.
    h(
      'p',
      { class: 'sr-only', role: 'alert' },
      done.length ? `Time’s up: ${done.map((t) => t.label).join(', ')}.` : '',
    ),
    done.length < timers.length
      ? h('p', { class: 'cook-timer-note' }, 'Keep the screen on: a locked phone cannot ring.')
      : null,
  );
  place();
}
