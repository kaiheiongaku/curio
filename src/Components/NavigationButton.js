import React from "react";
import '../Styling/NavigationButton.css'

const NavigationButton = ({title}) => {
  return (
    <div className="nav-buttons">
      <button className="nav-button">
        {title}
      </button>
    </div>
  )
}


export default NavigationButton;