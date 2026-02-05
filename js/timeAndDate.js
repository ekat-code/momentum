const time = document.querySelector('.time');
const dateElement = document.querySelector('.date');

// функция чтоб показать время
export const showTime = () => {
  const date = new Date();
  const currentDate = date.toLocaleTimeString();

  time.textContent = currentDate;
  setTimeout(showTime, 1000);
  showDate(date);
};

// функция чтоб отобразить дату
const showDate = (date) => {
  const options = {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  };

  dateElement.textContent = date.toLocaleDateString('ru-RU', options);
};