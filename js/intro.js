// ============================================================================
// THE INTRO: a closed fridge, the first thing that you see
//
// The visitor taps it -> the sound plays -> the door opens -> we enter the home page.
//
// Why do we wait for a tap? Browsers block sound until the visitor touches the page.
// So the tap opens the fridge, and it also lets the sound play.
//
// The drawing is in index.html (#intro), and the animations are in css/style.css ("Intro").
// This file only starts them, by adding the class "open".
// ============================================================================
import { $, wait } from './utils.js';

const intro = $('#intro');
const page = [$('header'), $('#home')]; // what is behind the intro

const sound = new Audio('assets/sounds/intro.mp3');
sound.preload = 'auto'; // downloads it now, so there is no delay after the tap
sound.volume = 0.7;

// Some people turn off animations on their device. For them we go straight to the home page.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function openFridge() {
  sound.play().catch(() => {}); // no sound is not a problem: the app opens anyway
  scrollTo(0, 0);
  intro.classList.add('open'); // all the CSS animations start here

  if (!calm) await wait(1650); // now the light covers the screen, so nobody sees the change
  page.forEach((element) => (element.inert = false));
  $('#home').classList.add('arrive');

  if (!calm) await wait(600); // the light goes away
  intro.remove();
}

// inert: while the intro is there, nobody can click or tab to the page behind it.
page.forEach((element) => (element.inert = true));
intro.focus({ preventScroll: true }); // so Enter and Space work too
intro.addEventListener('click', openFridge, { once: true });
