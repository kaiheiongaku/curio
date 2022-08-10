import React from "react";

const SettingsInput = ({id, labelText, buttonText}) => {
  return (
    <form>
      <div>
        <label>
          {labelText}
        </label>
        <button>
          {buttonText}
        </button>
      </div>
      <input
        id={id}
        type="text"
      />
    </form>
      
  )
}



export default SettingsInput