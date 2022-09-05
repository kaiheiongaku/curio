import React from "react";
import InputField from "./InputField";
import '../Styling/InputContainer.css'
import FilterContainer from "./FilterContainer";
import KeyWordsContainer from "./KeyWordsContainer";

const InputContainer = ({tags, setTags}) => {
  return (
    <section className="input-container">
      <h1>Keywords/Filters</h1>
      <InputField 
        setTags={setTags}
        tags={tags}
      />
      <KeyWordsContainer
        tags={tags} 
      />
      {/* <FilterContainer /> */}
    </section>
  )
}

export default InputContainer;