
import React, { useState } from 'react';

// Functional component handling multiple input fields
export function FuncControlledForm() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [inputError, setInputError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (name) {
      alert(`The name you entered was: ${name}, and Age: ${age}`);
    }

    // Continue further processing as required
    // perform validation as required
    // pass the data via an API to a DB ...
    // Navigate to the next page/component
  };

  function handleInputChange(event) {
    const value = event.target.value;
    setName(value);

    if (value.length < 5) {
      setInputError("Input must be at least 5 characters");
    } else {
      setInputError(null);
    }
  }

  function handleAgeChange(event) {
    setAge(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Controlled Form Example</h1>

      <label>
        Name:
        <input
          type="text"
          value={name}
          onChange={handleInputChange}
        />
      </label>

      {inputError && <p style={{ color: "red" }}>{inputError}</p>}

      <br />

      <label>
        Age:
        <input
          type="number"
          value={age}
          onChange={handleAgeChange}
        />
      </label>

      <br />

      <button type="submit">Submit</button>
    </form>
  );
}
export default FuncControlledForm;