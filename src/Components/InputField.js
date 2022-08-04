import React from "react";
import '../Styling/InputField.css'

const InputField = () => {



  return (
    <form className="input-form">
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 1"
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 1"
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 1"
        />
        <button>Generate</button>
    </form>
  )
}


export default InputField;

