import React from "react";
import '../Styling/InputField.css'

const InputField = ({tags, setTags}) => {

  const addTag = (e) => {
    if(e.key === 'ENTER') {
      console.log("value of input field", e.target.value)
      setTags([...tags, e.target.value])
      e.target.value = ''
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
          onChange={addTag}
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 2"
          onChange={addTag}
        />
        <input 
          id="keywordInput"
          type="text"
          placeholder="Keyword 3"
          onChange={addTag}
        />
        <div className="btn-container">
        {/* <button className="generate-btn">Add KeyWords</button> */}
        <button className="generate-btn">Generate</button>
        </div>
    </form>
  )
}


export default InputField;

