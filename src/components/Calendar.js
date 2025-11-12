import './Calendar.css'
import React, { useState , useEffect } from 'react'


function Calendar() {

    const today = new Date()
    const [month, setMonth] = useState(today.getMonth());
    const [year, setYear] = useState(today.getFullYear());
    const [event, setEvent] = useState('');
    const [clickedDate, setClickedDate] = useState(null);

    const daysInMonth = new Date(year, month +1, 0).getDate();
    const firstDayMonth = new Date(year, month, 1).getDay();
    const startDay = (firstDayMonth === 0) ? 6 : firstDayMonth -1;
    const lastDayMonth = new Date(year, month +1, 0).getDay();
    const endDay = (lastDayMonth === 0 ? 6 : lastDayMonth -1);
    
    const currentMonth = new Date(year, month, 1).toLocaleDateString('en-GB', { month: "long", year: "numeric"});

    const days = [];

    const [events, setEvents] = useState([]);
    const [eventID, setEventID] = useState(1);

    const [eventModal, setEventModal] = useState(false);


    // empty boxes to be added before the first day in a month
    for (let i =0; i < startDay; i++) {
        days.push('');
    }

    // all day numbers to be added
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i);
    }

    // empty boxes at the end of the month
    const boxesAtEnd = endDay === 6 ? 0 : 6 - endDay;
    for (let i = 0; i < boxesAtEnd; i++) {
        days.push('');
    }

    // creates the boxes for the calendar 
    const calendarCells = days.map((day, index) => {
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear())
        return <div key={index} className="today-box" onClick={toggleEventModal}>{day}</div>
        else {
        return <div key={index} className="day-box" onClick={toggleEventModal}>{day}</div>}
    });

    // function to switch to previous month
    function goToPreviousMonth() {
        if (month === 0) {
            setMonth(11);
            setYear(year - 1);
        } else {
            setMonth(month - 1);
        }
    }

    //function to switch to next month
    function goToNextMonth() {
        if (month === 11) {
            setMonth(0);
            setYear( year + 1);
        } else {
            setMonth(month + 1);
        }
    }

    //function to go back to current month
    function setCurrentMonth() {
        setMonth(today.getMonth())
        setYear(today.getFullYear())
    }

    //function to create an Event
    function handleSave() {
        const  newEvent = {
            id: eventID,
            date: clickedDate,
            title: event,
            description: ''
        };

        setEvents([...events, newEvent])
        setEventID(eventID + 1)
        setEventModal(false);
        setEvent('');
    }

    //Function to create pop up for the Event
    function toggleEventModal() {
        setEventModal(true)
    }
    

    return (
        <div className="calendar-Wrapper">
            <div className="header">
            <button className="monthButton prevMonth" onClick={goToPreviousMonth}>Prev</button>
            <h2 className="month" onClick={setCurrentMonth}>{currentMonth}</h2>
            <button className="monthButton nextMonth" onClick={goToNextMonth}>Next</button>
            </div>
            <div className="weekdays">
                <h3>MON</h3>
                <h3>TUE</h3>
                <h3>WED</h3>
                <h3>THU</h3>
                <h3>FRI</h3>
                <h3>SAT</h3>
                <h3>SUN</h3>
            </div>
            <div className="calendar">{calendarCells}</div>
            {eventModal && (
                <div className="event-modal">
                    <div>Create new Event</div>
                    <input type="text" value={event} maxLength={50} onChange={(e) => setEvent(e.target.value)}/>
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setEventModal(false)}>Close</button>
                </div>
            )}
        </div>
    );
}

export default Calendar