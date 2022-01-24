console.log('1. +40\n2. +15\n3. +22');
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