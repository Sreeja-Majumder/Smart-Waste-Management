import { useState, useEffect } from "react";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/Event.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

function Events() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
const [loading, setLoading] = useState(true);
useEffect(() => {
  const fetchEvents = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/events`
      );

      const data = await response.json();

      setEvents(data.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchEvents();
}, []);

  const handleRegister = async (id) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/events/${id}/join`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event._id === id
          ? {
              ...event,
              registered: true,
              seatsRemaining: event.seatsRemaining - 1,
            }
          : event
      )
    );

    alert(
      "Successfully Registered!\nPoints will be added after attendance verification."
    );
  } catch (error) {
    console.error("Registration error:", error);
  }
};

  return (
    <div className="event-page">
      <div className="event-header">
        <FaArrowLeft
          className="back-icon"
          onClick={() => navigate("/dashboard")}
        />

        <h1>Event Sign-up</h1>
      </div>

      <h2>Upcoming Events</h2>

      <div className="event-grid">
        {events.map((event) => (
<div className="event-card" key={event._id}>
              <h3>{event.title}</h3>

            <p>
  <FaCalendarAlt /> {event.date}
</p>

<p
  className="location-link"
  onClick={() =>
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        event.location
      )}`,
      "_blank"
    )
  }
>
  <FaMapMarkerAlt /> {event.location}
</p>

{!event.registered && (
  <>
    <p>
      Seats Remaining:
      <strong> {event.seatsRemaining}</strong>
    </p>

    <div className="points-badge">
      <FaStar /> +{event.points} Points
    </div>
  </>
)}


            {event.registered ? (
  <>
    <button className="registered-btn">
      Registered ✓
    </button>

    <p className="pending-points">
      You will earn {event.points} points
      after attendance verification.
    </p>

    <button
      className="calendar-btn"
      onClick={() =>
        window.open(
          `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${event.title}`
        )
      }
    >
      Add To Google Calendar
    </button>
  </>
) : (
  <button
    className="join-btn"
   onClick={() => handleRegister(event._id)}
  >
    Join Event & Claim Points
  </button>
)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;