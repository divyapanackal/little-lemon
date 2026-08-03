/* global fetchAPI , submitAPI*/



import React, { useReducer } from "react";
import { useState } from "react";
import BookingForm from "../components/BookingForm";
import { useNavigate } from "react-router-dom";
import bookImg from "../assets/restaurant.jpg";

export default function BookingPage() {    
    const updateTimes = (state, action) => {
      switch (action.type) {
        case "SET_AVAILABLE_TIMES":
          return fetchAPI(new Date(action.date));
          
        default:
          return state;
      }
    }
    
    const initializeTimes = () => {
      // Simulate fetching initial available times
      const today = new Date();
      return fetchAPI(today);
    }
    const [availableTimes, dispatch] = useReducer(updateTimes,[], initializeTimes);

    const [bookings, setBookings] = useState([]);

    const addBooking = (booking) => {
      setBookings([...bookings, booking]);
    };

    const navigate = useNavigate();
    const submitForm = (formData) => {
      if(submitAPI(formData)) {
        navigate("/confirmed");
      }
    }


  return (
    <div className="booking"> 
      <div className="container">
        <h1>Reservations</h1>
        <p>Welcome to the booking page. Here you can make reservations for our services.</p>
        <div className="booking-wrap">
          <div>
        <BookingForm availableTimes={availableTimes} dispatch={dispatch} addBooking={addBooking}  submitForm={submitForm}/>

          </div>
          <div>
            <img src={bookImg} alt="" />
          </div>
        </div>

{bookings.length > 0 && (
  <div>
    <h2>Bookings</h2>
        <table border="1" className="booking-table">
  <thead>
    <tr>
      <th>Date</th>
      <th>Time</th>
      <th>Occasion</th>
      <th>Guests</th>
    </tr>
  </thead>

  <tbody>
    {bookings.map((booking, index) => (
      <tr key={index}>
        <td>{booking.date}</td>
        <td>{booking.time}</td>
        <td>{booking.occasion}</td>
        <td>{booking.guests}</td>
      </tr>
    ))}
  </tbody>
</table>
</div>)}



      </div>
    </div>
  );
}