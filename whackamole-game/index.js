const gameScore = document.querySelector('.game__score');
const startButton = document.querySelector('.button-start');
const gameBoard = document.querySelector('.game__board');
const moles = document.querySelectorAll('.item-game__mole');
let lastIdx;
let isTimeUp = false;
let lastTenResults = [];
const rowsContainer = document.querySelector('.results__table tbody');
const rows = document.querySelectorAll('.results__table tbody tr');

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
  moles.forEach((mole) => mole.style.pointerEvents = 'auto');

  moleUp();
  setTimeout(() => {
    isTimeUp = true;
    startButton.classList.remove('active');
    const activeMole = document.querySelector('.item-game__mole.active');

    if (activeMole) {
      activeMole.style.pointerEvents = 'none';
    }

    saveResult(gameScore.textContent);
    const rows = createRows();

    renderRows(rows);
  }, 2000);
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

const saveResult = (score) => {
  if (lastTenResults.length === 10) {
    lastTenResults.splice(0, 1);
  }

  lastTenResults.push(score);
};

const createRows = () => {
  return lastTenResults.map((result, index) => {
    const row = document.createElement('tr');

    const numberColumn = document.createElement('td');
    numberColumn.textContent = `${index + 1}`;
    row.append(numberColumn);

    const scoreColumn = document.createElement('td');
    scoreColumn.textContent = result;
    row.append(scoreColumn);

    return row;
  });
};

const renderRows = (rows) => {
  rowsContainer.innerHTML = '';
  rowsContainer.append(...rows);
};
const setLocalStorage = () => {
  localStorage.setItem('lastTenResults', JSON.stringify(lastTenResults));
}

const getLocalStorage = () => {
  if(localStorage.getItem('lastTenResults')) {
    lastTenResults = JSON.parse(localStorage.getItem('lastTenResults'));
    const rows = createRows();
    renderRows(rows);
  }
}

startButton.addEventListener('click', startGame);
gameBoard.addEventListener('click', whackOnMole);
window.addEventListener('beforeunload', setLocalStorage);
window.addEventListener('load', getLocalStorage);
