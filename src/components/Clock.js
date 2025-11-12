import { useState, useEffect } from "react";
import './Clock.css';

function Clock() {
    const [time, setTime] = useState(new Date());
    const hours = String(time.getHours()).padStart(2, '0');
    const minutes = String(time.getMinutes()).padStart(2, '0');
    const seconds = String(time.getSeconds()).padStart(2, '0');

    useEffect(()=> {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

         return () => clearInterval(interval); // cleanup when the component is removed
    }, []);

    return (
        <div className="clock-Wrapper">
            <p className="clock-text">
                {hours}:{minutes}:{seconds} 
            </p>
            <p className="current-date">
                {time.toLocaleDateString('en-GB', { weekday: "long", year: "numeric", month: "numeric", day: "numeric"})}
            </p>
        </div>
    );
}

export default Clock;