const openButton = document.getElementById('openGift');
const intro = document.getElementById('intro');
const celebration = document.getElementById('celebration');
const replay = document.getElementById('replay');

function openGift() {
  intro.classList.add('is-opening');

  window.setTimeout(() => {
    intro.hidden = true;
    celebration.classList.add('is-visible');
    celebration.setAttribute('aria-hidden', 'false');
  }, 700);
}

function resetGift() {
  celebration.classList.remove('is-visible');
  celebration.setAttribute('aria-hidden', 'true');

  window.setTimeout(() => {
    intro.hidden = false;
    intro.classList.remove('is-opening');
  }, 500);
}

openButton.addEventListener('click', openGift);
replay.addEventListener('click', resetGift);
