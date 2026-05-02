function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const controlsEl = document.querySelector('#controls');
const inputEl = controlsEl.querySelector('input[type="number"]');
const createBtnEl = controlsEl.querySelector('[data-create]');
const destroyBtnEl = controlsEl.querySelector('[data-destroy]');
const boxesEl = document.querySelector('#boxes');

createBtnEl.addEventListener('click', () => {
  const amount = Number.parseInt(inputEl.value, 10);

  if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
    return;
  }

  destroyBoxes();
  createBoxes(amount);
  inputEl.value = '';
});

destroyBtnEl.addEventListener('click', () => {
  destroyBoxes();
});

function createBoxes(amount) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < amount; i += 1) {
    const size = 30 + i * 10;
    const box = document.createElement('div');

    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();

    fragment.append(box);
  }

  boxesEl.append(fragment);
}

function destroyBoxes() {
  boxesEl.innerHTML = '';
}
