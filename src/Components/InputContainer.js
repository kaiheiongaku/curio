import React from "react";
import InputField from "./InputField";
import '../Styling/InputContainer.css'
import FilterContainer from "./FilterContainer";
import KeyWordsContainer from "./KeyWordsContainer";

const InputContainer = ({keyword, setKeyWord, removeKeyword}) => {
  return (
    <section className="input-container">
      <h1>Keywords/Filters</h1>
      <InputField 
        setKeyWord={setKeyWord}
        keyword={keyword}
      />
      <KeyWordsContainer
        keyword={keyword} 
        removeKeyword={removeKeyword}
        setKeyword={setKeyWord}
      />
      {/* <FilterContainer /> */}
    </section>
  )
}

export default InputContainer;