import i18Obj from './translate.js';

console.log('1. +25\n2. +25\n3. +0\n4. +0\n5. +0');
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
  }
}

function changeLanguageButtonsClassActive(e) {
  if (e.target.classList.contains('language__item')) {
    changeClassActive(e, 'language__item');
  }
}

languageButtonsWrapper.addEventListener('click', changeLanguage);
languageButtonsWrapper.addEventListener('click', changeLanguageButtonsClassActive);

const themeIcon = document.querySelector('.header__theme-icon');

function toggleTheme() {
  document.documentElement.classList.toggle('light-theme');
}

themeIcon.addEventListener('click', toggleTheme);
