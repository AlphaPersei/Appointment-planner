import React, { useState } from "react";

import { AppointmentForm } from "../../components/appointmentForm/AppointmentForm";
import { TileList } from "../../components/tileList/TileList";

export const AppointmentsPage = (props) => {
  const {appointments, contacts, addAppointment} = props;

   const [title, setTitle] = useState("");
   const [contact, setContact] = useState("");
   const [date, setDate] = useState("");
   const [time, setTime] = useState("");

  /*
  Define state variables for 
  appointment info
  */

  ;
    /*
    Add contact info and clear data  
    */
   const handleSubmit = (e) => {
      e.preventDefault();
      /*    This defines a constant variable named handleSubmit and assigns it an arrow function.
    e is the parameter representing the event object that is automatically passed to the function when the event (e.g., a form submission) occurs. It's a common abbreviation for "event".
e.preventDefault();: preventDefault() is a method available on the event object.
    When called, it stops the browser from executing the default action normally associated with that event*/

    addAppointment(title, contact, date, time);

    // Clear form state
    setTitle("");
    setContact("");
    setDate("");
    setTime("");
  };

  return (
    <div>
      <section>
        <h2>Add Appointment</h2>
      <AppointmentForm
          title={title}
          setTitle={setTitle}
          contact={contact}
          setContact={setContact}
          date={date}
          setDate={setDate}
          time={time}
          setTime={setTime}
          contacts={contacts}
          handleSubmit={handleSubmit}
        />


      </section>
      <hr />
      <section>
        <h2>Appointments</h2>
        <TileList tiles={appointments} />
      </section>
    </div>
  );
};