import React from "react";

export const ContactPicker = (props) => {

const {contacts, onChange, value, name} = props;



  return (
    <>
    <select name={name} value={value}  onChange={onChange}>
      <option value=""> No Contact Selected</option>
      {contacts.map((contact, index)=> (
        <option key={index} value={contact.name}>
          {contact.name}
        </option>
      ))}
      </select></>
  );
};
