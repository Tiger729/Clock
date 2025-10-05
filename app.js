const hour = document.getElementById('hour');
const minute = document.getElementById('minute');
const second = document.getElementById('second');
const digital = document.getElementById('digital');
const dateDisplay = document.getElementById('date');

// helper function for leading zero
function formatTime(value) {
    return value < 10 ? '0' + value : value;
}
// the function for making our clock dynamic

function clock() {
    const now = new Date();
    const n_hour = now.getHours();
    const n_minute = now.getMinutes();
    const n_second = now.getSeconds();

    const hour_angle = (n_hour % 12) * 30 +  (n_minute / 60) * 30 + 90;
    const minute_angle = n_minute * 5 + (n_second / 60) * 6 + 85;
    const second_angle = n_second * 6 + 85;
    
    hour.style.transform = `rotate(${hour_angle}deg)`;
    minute.style.transform = `rotate(${minute_angle}deg)`;
    second.style.transform = `rotate(${second_angle}deg)`;

    // digital.textContent = `${n_hour} : ${n_minute} : ${n_second}`;
// digital clock with AM/PM
    let period = n_hour >= 12 ? "PM" : "AM";
    let displayHour = n_hour % 12;
    displayHour = displayHour ? displayHour : 12; // agar 0 hai to 12 show karo

    digital.textContent = `${formatTime(displayHour)} : ${formatTime(n_minute)} : ${formatTime(n_second)} ${period}`;

    // date display 
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

     const dayName = days[now.getDay()];
     const day = formatTime(now.getDate());
     const month = months[now.getMonth()];
     const year = now.getFullYear();

        dateDisplay.textContent = `${dayName}, ${day} ${month} ${year}`;
}

setInterval(clock,1000);
clock();