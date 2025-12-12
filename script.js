
let currentDate = new Date();

const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function saveCompletion(date) {
    const key = `habit-complete-${date}`;
    const isCompleted = localStorage.getItem(key);

    if (isCompleted) {
        localStorage.removeItem(key);
        return false;
    } else {
        localStorage.setItem(key, 'true');
        return true;
    }
}

function renderCalendar() {
   
    const year = currentDate.getFullYear();
    const monthIndex = currentDate.getMonth();

    const monthYearDisplay = document.getElementById('month-year-display');
    monthYearDisplay.textContent = `${MONTH_NAMES[monthIndex]} ${year}`;

    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = ''; 

    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    daysOfWeek.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'day-header';
        dayHeader.textContent = day;
        grid.appendChild(dayHeader);
    });

    const date = new Date(year, monthIndex, 1);
    const firstDayIndex = date.getDay(); 
    for (let i = 0; i < firstDayIndex; i++) {
        grid.appendChild(createDayBox(null));
    }

    while (date.getMonth() === monthIndex) {
        const day = date.getDate();
    
        const fullDateKey = `${year}-${monthIndex + 1}-${day}`; 

        const dateBox = createDayBox(day, fullDateKey);

        if (localStorage.getItem(`habit-complete-${fullDateKey}`)) {
            dateBox.classList.add('completed');
        }

        dateBox.addEventListener('click', function() {
            const isNowCompleted = saveCompletion(this.dataset.date);
            this.classList.toggle('completed', isNowCompleted);
        });

        grid.appendChild(dateBox);
        date.setDate(date.getDate() + 1); 
    }
}

function createDayBox(day, fullDateKey) {
    const box = document.createElement('div');
    if (day === null) {
        box.className = 'date-box empty';
    } else {
        box.className = 'date-box';
        box.dataset.date = fullDateKey;
        box.textContent = day;
    }
    return box;
}

function nextMonth() {
    
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

document.addEventListener('DOMContentLoaded', () => {
   
    document.getElementById('prev-month-btn').addEventListener('click', prevMonth);
    document.getElementById('next-month-btn').addEventListener('click', nextMonth);
    
    renderCalendar();
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => console.log('SW registered: ', registration))
      .catch(registrationError => console.log('SW registration failed: ', registrationError));
  });
}