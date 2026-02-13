const greeting = document.querySelector('.greeting');
const input = document.querySelector('.name');

// функция чтоб получить время суток
const getTimeOfDay = (hours) => {
  if (hours >= 6 && hours < 12) {
    return 'morning';
  } else if (hours >= 12 && hours < 18) {
    return 'afternoon';
  } else if (hours >= 18 && hours < 24) {
    return 'evening';
  } else {
    return 'night';
  }
};

// функция чтоб показать приветствие
export const showGreeting = (date) => {
  const hours = date.getHours();
  const greetingText = `Good ${getTimeOfDay(hours)},`;
  greeting.textContent = greetingText;
};

// сохранить данные в local storage
const setLocalStorage = () => {
  localStorage.setItem('name', input.value);
};

//получить данные из local storage
const getLocalStorage = () => {
  const name = localStorage.getItem('name');

  if (name !== null) {
    input.value = name;
  }
};

window.addEventListener('beforeunload', setLocalStorage);
window.addEventListener('load', getLocalStorage);