import i18Obj from './translate.js';

// MENU-BURGER
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
const navigationList = document.querySelector('.menu__list');

function toggleMenu() {
  burger.classList.toggle('open');
  menu.classList.toggle('open');
  document.body.classList.toggle('lock');
}

function closeMenu(e) {
  if (e.target.classList.contains('menu__link')) {
    menu.classList.remove('open');
    burger.classList.remove('open');
    document.body.classList.remove('lock');
  }
}

burger.addEventListener('click', toggleMenu);
navigationList.addEventListener('click', closeMenu);

// CHANGE IMAGES
const portfolioButtonsWrapper = document.querySelector('.portfolio__buttons');
const portfolioImages = document.querySelectorAll('.portfolio__image');
const seasons = ['winter', 'spring', 'summer', 'autumn'];

function changeImage(e) {
  if (e.target.classList.contains('portfolio__button')) {
    const season = e.target.dataset.season;
    portfolioImages.forEach((image, index) => image.src = `./assets/img/portfolio/${season}/${index + 1}.jpg`);
  }
}

function preloadImages() {
  seasons.forEach((season) => {
    for(let i = 1; i <= 6; i++) {
      const img = new Image();
      img.src = `./assets/img//portfolio/${season}/${i}.jpg`;
    }
  });
}

function changeClassActive(e, className) {
  const elements = document.querySelectorAll(`.${className}`);

  elements.forEach((element) => element.classList.remove('active'));

  e.target.classList.add('active');
}

function changePortfolioButtonsClassActive(e) {
  if (e.target.classList.contains('portfolio__button')) {
    changeClassActive(e, 'portfolio__button');
  }
}

portfolioButtonsWrapper.addEventListener('click', changeImage);
portfolioButtonsWrapper.addEventListener('click', changePortfolioButtonsClassActive);
preloadImages();

// LANGUAGE
function getTranslate(language) {
  const translateElements = document.querySelectorAll('[data-i18n]');

  translateElements.forEach((element) => {
    if (i18Obj[language][element.dataset.i18n]) {
      element.textContent = i18Obj[language][element.dataset.i18n];
    }
    if (element.placeholder) {
      element.placeholder = i18Obj[language][element.dataset.i18n];
      element.textContent = '';
    }
  })
}

const languageButtonsWrapper = document.querySelector('.language');

function changeLanguage(e) {
  if (e.target.classList.contains('language__item')) {
    getTranslate(e.target.dataset.language);

    if (language === 'en') {
      language = 'ru';
    } else {
      language = 'en';
    }
  }
}

function changeLanguageButtonsClassActive(e) {
  if (e.target.classList.contains('language__item')) {
    changeClassActive(e, 'language__item');
  }
}

languageButtonsWrapper.addEventListener('click', changeLanguage);
languageButtonsWrapper.addEventListener('click', changeLanguageButtonsClassActive);

// THEME
const themeIcon = document.querySelector('.header__theme-icon');

function toggleTheme() {
  document.documentElement.classList.toggle('light-theme');

  if (theme === 'light') {
    theme = 'dark';
  } else {
    theme = 'light';
  }
}

themeIcon.addEventListener('click', toggleTheme);

// localStorage
let language = 'en';
let theme = 'light';

function setLocalStorage() {
  localStorage.setItem('language', language);
  localStorage.setItem('theme', theme);
}

function getLocalStorage() {
  if (localStorage.getItem('language')) {
    language = localStorage.getItem('language');

    getTranslate(language);

    const languageItems = document.querySelectorAll('.language__item');
    languageItems.forEach((languageItem) => languageItem.classList.remove('active'));
    document.querySelector(`[data-language=${language}]`).classList.add('active');
  }

  if (localStorage.getItem('theme')) {
    theme = localStorage.getItem('theme');

    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
    }
  }
}

window.addEventListener('beforeunload', setLocalStorage);
window.addEventListener('load', getLocalStorage);

// BUTTONS EFFECTS
function addScaleEffect(e) {
  if (e.target.classList.contains('portfolio__button')) {
    const x = e.clientX;
    const y = e.clientY;

    const buttonCoordsInWindow = e.target.getBoundingClientRect();
    const buttonTop = buttonCoordsInWindow.y;
    const buttonLeft = buttonCoordsInWindow.x;

    const xInside = x - buttonLeft;
    const yInside = y - buttonTop;

    const circle = document.createElement('span');
    circle.classList.add('circle');
    circle.style.top = yInside + 'px';
    circle.style.left = xInside + 'px';

    e.target.appendChild(circle);

    setTimeout(() => circle.remove(), 50000);
  }
}

portfolioButtonsWrapper.addEventListener('click', addScaleEffect);
