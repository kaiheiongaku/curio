import React from "react";
import '../Styling/InputField.css'

const InputField = () => {



  return (
    <form className="input-form">
      <label for="keywordInput">
      Keywords:
      </label>
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 1"
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 2"
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 3"
        />
        <div className="btn-container">
        <button className="generate-btn">Generate</button>
        </div>
    </form>
  )
}


export default InputField;

