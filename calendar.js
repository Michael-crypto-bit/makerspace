// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";

import { arrayRemove, serverTimestamp, deleteDoc, where, query, getFirestore, collection, addDoc, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";



const firebaseConfig = {
  apiKey: "AIzaSyCinc3NEqDVIxyM4fJ7P8CRo4xMAc1IaXg",
  authDomain: "makerspace-18269.firebaseapp.com",
  projectId: "makerspace-18269",
  storageBucket: "makerspace-18269.firebasestorage.app",
  messagingSenderId: "343570133102",
  appId: "1:343570133102:web:5311039f12a0af24e8367f",
  measurementId: "G-ME346D5CEX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Calendar setup
const monthYear = document.getElementById('month-year'); // Displays the current month and year.
const daysContainer = document.getElementById('days'); // Container for the calendar days.
const weekdaysContainer = document.querySelector('.weekdays'); // Row showing weekday labels
const prevButton = document.getElementById('prev'); // Button to navigate to the previous month.
const nextButton = document.getElementById('next'); // Button to navigate to the next month.



const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
]; // Array of month names for display.

let currentDate = new Date(); // The date being displayed on the calendar.
currentDate.setHours(0, 0, 0, 0);
console.log("setup dates")
let today = new Date(); // The current date.
today.setHours(0, 0, 0, 0);

let viewMode = sessionStorage.getItem("calendarView") || "week"; // Store selected view mode

let nav = 0; // Navigation state for calendar (previous or next month)
let events = [];

// Add meetings to the `events` array
// export async function addMeetings() {
//     console.log("adding meetings");
//     events = [];
//     const databaseItems = await getDocs(collection(db, "clubs"));

//     for (const item of databaseItems.docs) {
//         // Get a reference to the subcollection "all-meetings"
//         const meetingsCollectionRef = collection(item.ref, "all-meetings");
//         const meetingDocs = await getDocs(meetingsCollectionRef);
//         // Loop through meetings and extract meeting data using a for loop
//         for (let i = 0; i < meetingDocs.docs.length; i++) {
//             const meeting = meetingDocs.docs[i];  // Access each meeting document
//             const meetingDate = meeting.data().date.toDate();
//             const month = meetingDate.getMonth() + 1; // Months are 0-indexed, so add 1
//             const day = meetingDate.getDate(); // Get the day of the month
//             const year = meetingDate.getFullYear(); // Get the full year
//             const formattedDate = `${month}/${day}/${year}`;
//             const timestamp = meeting.data().date
//             const date = timestamp.toDate();
//             const time = date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
//             const type = meeting.data().type || (meeting.data().isAnEvent ? 'Event' : 'Meeting');

//             events.push({
//                 dateObj: meetingDate,
//                 date: formattedDate, // Save the date.
//                 title: item.data().clubName.toString(), // Save the inputted title.
//                 username: item.data().username,
//                 location: meeting.data().location,
//                 description: meeting.data().description,
//                 time: time,
//                 type: type,
//                 privateMeeting: meeting.data().privateMeeting || false
//             });
//         }
//     }

//     events.sort((a, b) => a.dateObj - b.dateObj);

//     initializeViewToggle();
    renderCalendar(currentDate);
// }

export function initializeViewToggle() {
    console.log("initializing the view toggle")
    const buttons = document.querySelectorAll('.view-toggle__btn');

    // set initial active state from current viewMode
    const setActive = () => {
        buttons.forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.view === viewMode);
        });
    };

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const nextView = btn.dataset.view;
            if (nextView === viewMode) return;

            // On mobile, Month is disabled. Guard here.
            const isMobile = window.matchMedia('(max-width: 700px)').matches;
            if (isMobile && nextView === 'month') return;

            viewMode = nextView;
            sessionStorage.setItem('calendarView', viewMode);
            setActive();
            renderCalendar(currentDate);
        });
    });

    //  "week-only" on small screens;  Month option on desktop
    const mql = window.matchMedia('(max-width: 700px)');

    const enforceViewportRules = () => {
        const monthBtn = document.querySelector('.view-toggle__btn[data-view="month"]');

        if (mql.matches) {
            // MOBILE: hide Month button and force Week if needed
            if (monthBtn) monthBtn.style.display = 'none';
            if (viewMode !== 'week') {
                viewMode = 'week';
                sessionStorage.setItem('calendarView', 'week');
                setActive();
                renderCalendar(currentDate);
            }
        } else {
            // DESKTOP: show Month button again
            if (monthBtn) monthBtn.style.display = '';
            setActive(); // keep classes in sync
            renderCalendar(currentDate);
        }
    };

    // run once after buttons exist, and on viewport changes
    enforceViewportRules();
    // modern browsers
    if (mql.addEventListener) {
        mql.addEventListener('change', enforceViewportRules);
    } else {
        // Safari < 14 fallback
        mql.addListener(enforceViewportRules);
    }
}



// Call the addMeetings function to populate events before rendering the calendar




// Renders the calendar for the given date.
// `date`: The date for which the calendar should be rendered.
export function renderCalendar(date) {
    console.log("render calendar")
    const viewIsMonth = viewMode === "month";
    const year = date.getFullYear();
    const month = date.getMonth();

    daysContainer.innerHTML = '';
    daysContainer.classList.toggle('days--week', !viewIsMonth);

    if (viewIsMonth) {
        renderMonthView({ year, month });
    } else {
        renderWeekView(date);
    }
}

export function renderMonthView({ year, month }) { //renders the overall current month, not used yet
    console.log("render month view")
    const firstDay = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    monthYear.innerText = `${months[month]} ${year}`;

    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDay; i > 0; i--) {
        const prevMonthDate = prevMonthLastDay - i + 1;
        const dayDiv = createDayCell({
            label: prevMonthDate,
            date: new Date(year, month - 1, prevMonthDate),
            fade: true
        });
        daysContainer.appendChild(dayDiv);
    }

    for (let day = 1; day <= lastDay; day++) {
        const dateObj = new Date(year, month, day);
        const isToday = dateObj.getTime() === today.getTime();
        const dayDiv = createDayCell({
            label: day,
            date: dateObj,
            highlightToday: isToday
        });
        daysContainer.appendChild(dayDiv);
    }

    const nextMonthStartDay = 7 - new Date(year, month + 1, 1).getDay();
    for (let i = 1; i <= nextMonthStartDay; i++) {
        const dayDiv = createDayCell({
            label: i,
            date: new Date(year, month + 1, i),
            fade: true
        });
        daysContainer.appendChild(dayDiv);
    }

    weekdaysContainer.classList.remove('weekdays--hidden');
    weekdaysContainer.setAttribute('aria-hidden', 'false');
}

export function renderWeekView(referenceDate) { //renders the week view on the calendar, default and used
    console.log("rendering week view")
    const weekStart = new Date(referenceDate);
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(referenceDate.getDate() - referenceDate.getDay());

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(0, 0, 0, 0);
 
    monthYear.innerText = formatWeekHeader(weekStart, weekEnd);

    weekdaysContainer.classList.add('weekdays--hidden');
    weekdaysContainer.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < 7; i++) {
        const currentDay = new Date(weekStart);
        currentDay.setDate(weekStart.getDate() + i);
        currentDay.setHours(0, 0, 0, 0);
        const isToday = currentDay.getTime() === today.getTime();

        const dayDiv = createDayCell({
            label: currentDay.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
            date: currentDay,
            highlightToday: isToday,
            enforceWidth: true,
            weekdayLabel: currentDay.toLocaleDateString(undefined, { weekday: 'short' })
        });
        daysContainer.appendChild(dayDiv);
    }
}

export function createDayCell({ label, date, fade = false, highlightToday = false, enforceWidth = false, weekdayLabel = '' }) {//creates each day card for the calendar for items to be put in
    const dayDiv = document.createElement('div');
    dayDiv.classList.add('actualday');
    if (fade) dayDiv.classList.add('fade');
    if (highlightToday) dayDiv.classList.add('today');
    if (enforceWidth) dayDiv.classList.add('actualday--week');

    const numberSpan = document.createElement('span');
    numberSpan.className = 'day-number';
    numberSpan.textContent = label;

    if (weekdayLabel) {
        const weekdaySpan = document.createElement('span');
        weekdaySpan.className = 'day-weekday';
        weekdaySpan.textContent = weekdayLabel;
        dayDiv.appendChild(weekdaySpan);
    }

    const eventsWrap = document.createElement('div');
    eventsWrap.className = 'day-events';

    dayDiv.appendChild(numberSpan);
    dayDiv.appendChild(eventsWrap);
    attachEventsToDay({ container: dayDiv, date });

    return dayDiv;
}

export async function attachEventsToDay({ container, date }) { //attaches service opportunity to the day object it was called on
    console.log("running attachEvents")
        const incompleteQuery = query(collection(db, "makerspace"), where("completed", "==", false), where("dueDate", ">=", date), where("dueDate", "<", new Date(date.getTime() + 86400000))); //only pulls non-completed items
        const incompleteSnapshot = await getDocs(incompleteQuery);
        console.log("incomplete:"+incompleteSnapshot.size)
        incompleteSnapshot.forEach((event) => {
            console.log("after initialization")
            const eventDiv = document.createElement('div');
            console.log("name: "+event.data().name)
            // ensure we have a clean time string (fallback to dateObj if needed)
            // const timeStr = event.time || (new Date(event.dateObj)).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

        
            const label = `${event.data().name} ${"-"}`;
            eventDiv.textContent = label;
            eventDiv.setAttribute('title', label);
        

        

            eventDiv.classList.add('event');
            console.log("hi05");
            eventDiv.addEventListener('click', function () { //doesnt do anything yet, but will have onclick function to get more info about a certain task
            console.log("hi02"+document.getElementById("clubPopUp").value);
            const infoModal = document.getElementById("eventInfoModal");
            console.log("hi03"+document.getElementById("clubPopUp").value);
            document.getElementById("clubPopUp").innerHTML = "Club: ";
            // document.getElementById("locationPopUp").innerHTML = "Location: ";

            document.getElementById("clubPopUp").innerHTML += event.data().name;
            // document.getElementById("locationPopUp").innerHTML += event.location;
                console.log("hi04"+document.getElementById("clubPopUp").value);
            infoModal.style.display = "flex";
            console.log("jake shenanigans name:"+event.data().name);
        });

        const eventsWrapper = container.querySelector('.day-events') || container;
        eventsWrapper.appendChild(eventDiv);
    });
}

function formatWeekHeader(startDate, endDate) { //formats into week view
    const startMonthName = months[startDate.getMonth()];
    const endMonthName = months[endDate.getMonth()];
    const startYear = startDate.getFullYear();
    const endYear = endDate.getFullYear();

    if (startYear === endYear) {
        if (startMonthName === endMonthName) {
            return `${startMonthName} ${startDate.getDate()} - ${endDate.getDate()}, ${startYear}`;
        }
        return `${startMonthName} ${startDate.getDate()} - ${endMonthName} ${endDate.getDate()}, ${startYear}`;
    }

    return `${startMonthName} ${startDate.getDate()}, ${startYear} - ${endMonthName} ${endDate.getDate()}, ${endYear}`;
}

// Navigate to the previous month.
prevButton.addEventListener('click', function () {
    if (viewMode === "month") {
        currentDate.setMonth(currentDate.getMonth() - 1);
    } else {
        currentDate.setDate(currentDate.getDate() - 7);
    }
    renderCalendar(currentDate);
});

// Navigate to the next month.
nextButton.addEventListener('click', function () {
    if (viewMode === "month") {
        currentDate.setMonth(currentDate.getMonth() + 1);
    } else {
        currentDate.setDate(currentDate.getDate() + 7);
    }
    renderCalendar(currentDate);
});


console.log("ran the code");
// Initial render of the calendar.
