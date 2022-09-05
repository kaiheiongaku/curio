import React from "react";
import '../Styling/InputField.css'

const InputField = ({keyword, setKeyword}) => {

  const addKeyword = (event) => {
    if(event.key === 'Enter') {
      // event.preventDefault()
      setKeyword([...keyword, event.target.value])
      event.target.value = ''
    }
  }


  return (
    <form className="input-form">
      <label htmlFor="keywordInput">
      Keywords:
      </label>
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 1"
          onChange={addKeyword}
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 2"
          onChange={addKeyword}
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 3"
          onChange={addKeyword}
        />
        <div className="btn-container">
        {/* <button className="generate-btn">Add KeyWords</button> */}
        <button className="generate-btn">Generate</button>
        </div>
    </form>
  )
}


export default InputField;

