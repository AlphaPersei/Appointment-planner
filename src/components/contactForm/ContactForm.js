import React from "react";

export const ContactForm = ({
  name,
  setName,
  phone,
  setPhone,
  email,
  setEmail,
  handleSubmit
}) => {
  return (
    <form onSubmit={handleSubmit}>
      Name <input
      type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      /*onChange: This is a React event handler prop. It listens for changes in the input element (like a user typing or pasting text) and executes the function provided to it every time a change occurs.
={(e) => ...}: This defines an arrow function that runs when the onChange event fires.

    e: This is a shorthand for the event object that the browser passes to the function. This object contains all the information about the event that just happened.
    e.target: This refers to the specific DOM element (in this case, the <input> field) that triggered the event.
    e.target.value: This accesses the current value entered in that input field at the moment the change occurred.

setName(...): This is a state-updating function (likely from the useState React Hook, e.g., const [name, setName] = useState('')). It updates the name variable in your component's state to match the new value from the input field, which causes React to re-render the component with the new data.
required: This is a standard HTML attribute. It enforces built-in browser validation, ensuring that the user must fill in this input field before they can submit the form.*/ 

      />
      Tel<input
      type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          pattern="[1-9][0-9]{2}-[1-9][0-9]{2}-[0-9]{4}"
        required
      />
      Email<input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
      type="submit"
      value="Add Contact"/>
      
      </form>
  );
};

