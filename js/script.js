import { showTime } from './timeAndDate.js';
import { getRandomNum, setBackground, getSlideNext, getSlidePrev } from './bg-slider.js';

document.addEventListener('DOMContentLoaded', () => {
  showTime();
  getRandomNum();
  setBackground();

  const buttonNext = document.querySelector('.slide-next');
  const buttonPrev = document.querySelector('.slide-prev');

  buttonNext.addEventListener('click', getSlideNext);
  buttonPrev.addEventListener('click', getSlidePrev);
});