import React from "react";
import InputField from "./InputField";
import '../Styling/InputContainer.css'
import FilterContainer from "./FilterContainer";
import KeyWordsContainer from "./KeyWordsContainer";

const InputContainer = () => {
  return (
    <section className="input-container">
      <h1>Keywords/Filters</h1>
      <InputField />
      <KeyWordsContainer />
      {/* <FilterContainer /> */}
    </section>
  )
}

export default InputContainer;