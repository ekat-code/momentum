let randomNum = 1;

// функция чтоб получить случайное число от 1 до 20
export const getRandomNum = () => {
  randomNum = Math.floor(Math.random() * 20) + 1;
};

// функция чтоб установить фон
export const setBackground = () => {
  const bg = randomNum;
  const formatNum = bg < 10 ? String(bg).padStart(2, '0') : String(bg);

  document.body.style.backgroundImage = 
    `url('https://raw.githubusercontent.com/rolling-scopes-school/stage1-tasks/assets/images/evening/${formatNum}.jpg')`;
};

// функция чтоб пролистнуть слайдер на следующий
export const getSlideNext = () => {
  if (randomNum < 20) {
    randomNum++;
  } else {
    randomNum = 1;
  }
  setBackground();
};

// функция чтоб пролистнуть слайдер на предыдущий
export const getSlidePrev = () => {
  if (randomNum > 1) {
    randomNum--;
  } else {
    randomNum = 20;
  }
  setBackground();
};