import React from "react";
import InputField from "./InputField";
import '../Styling/InputContainer.css'

const InputContainer = () => {
  return (
    <section className="input-container">
      <h1>Keywords/Filters</h1>
      <InputField />
    </section>
  )
}

export default InputContainer;