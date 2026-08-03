/* global submitAPI */


import React, { useState } from "react";
import Button from "./Button";


export default function BookingForm({ availableTimes, dispatch, addBooking,submitForm }) {

  const occasions = ["Birthday", "Anniversary", "Business Meeting", "Other"];

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [selectedTime, setSelectedTime] = useState("");

  function isFormValid() {
    return (
      selectedDate !== "" &&
      availableTimes.length > 0 &&
      selectedOccasion !== "" &&
      numberOfGuests >= 1 &&
      numberOfGuests <= 10
    );
  }

  const clearForm = () => {
    setSelectedDate("");
    setSelectedOccasion("");
    setNumberOfGuests(1);
    setSelectedTime("");
  };

  function handleSubmit(event) {
    event.preventDefault();

    if(!isFormValid()) {
      console.log("Form is invalid. Please fill in all required fields.");
      return;
    }
    const formData = {
      date: selectedDate,
      time: selectedTime,
      occasion: selectedOccasion,
      guests: numberOfGuests,
    };

    // const success = submitAPI(formData);
    // if (success) {
    //   addBooking(formData);
    //   console.log("Booking successful!");
    //   clearForm();
    // } else {
    //   console.log("Booking failed. Please try again.");
    // }

    submitForm(formData);
    clearForm();
  }

  const handleDateChange = (event) => {
    const date = event.target.value;
    setSelectedDate(date);
    dispatch({ type: "SET_AVAILABLE_TIMES", date });
  }


  return (
    <div className="booking-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="date">Choose Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={selectedDate}
            onChange={handleDateChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="time">Choose Time:</label>

          <select
            id="time"
            name="time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            required
          >
            <option value="">Select a time</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="occasion">Occasion:</label>
          <select
            id="occasion"
            name="occasion"
            value={selectedOccasion}
            onChange={(e) => setSelectedOccasion(e.target.value)}
            required
          >
            <option value="">Select an occasion</option>
            {occasions.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="guests">Number of Guests:</label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={numberOfGuests}
            onChange={(e) => setNumberOfGuests(parseInt(e.target.value))}
            min="1"
            max="10"
            required
          />
        </div>
        <div className="form-group">
          <Button type="submit" aria-label="onclick" className="btn-primary">Submit</Button>
        </div>
      </form>
    </div>
  );
}
