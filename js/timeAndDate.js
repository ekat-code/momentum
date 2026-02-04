const time = document.querySelector('.time');

// функция чтоб показать время
export const showTime = () => {
  const date = new Date();
  const currentDate = date.toLocaleTimeString();
  time.textContent = currentDate;
  setTimeout(showTime, 1000);
};