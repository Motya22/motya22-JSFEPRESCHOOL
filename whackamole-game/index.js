const gameScore = document.querySelector('.game__score');
const startButton = document.querySelector('.button-start');
const gameBoard = document.querySelector('.game__board');
const moles = document.querySelectorAll('.item-game__mole');
let lastIdx;
let isTimeUp = false;

const getRandomAppearanceTime = (min, max) => Math.round(Math.random() * (max - min) + min);

const getRandomMole = (moles) => {
  const idx = Math.floor(Math.random() * moles.length);

  if (idx === lastIdx) {
    return getRandomMole(moles);
  }

  lastIdx = idx;
  const mole = moles[idx];

  return mole;
};

const moleUp = () => {
  const randomAppearanceTime = getRandomAppearanceTime(200, 1000);
  const randomMole = getRandomMole(moles);

  randomMole.classList.add('active');
  setTimeout(() => {
    randomMole.classList.remove('active');

    if (!isTimeUp) {
      moleUp();
    }
  }, randomAppearanceTime);
};

const startGame = () => {
  gameScore.textContent = '0';
  isTimeUp = false;
  startButton.classList.add('active');

  moleUp();
  setTimeout(() => {
    isTimeUp = true;
    startButton.classList.remove('active');
  }, 10000);
};

const whackOnMole = (e) => {
  if (e.target.parentElement.classList.contains('item-game__mole')) {
    if (!e.isTrusted) {
      return; // protection from cheaters
    }

    const mole = e.target.parentElement;

    gameScore.textContent++;
    mole.classList.remove('active');
  }
};

startButton.addEventListener('click', startGame);
gameBoard.addEventListener('click', whackOnMole);
