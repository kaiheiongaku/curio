import React from "react";
import { NavLink } from 'react-router-dom'
import '../Styling/NavigationButton.css'

const NavigationButton = ({title, navTo}) => {
  return (
    <div className="nav-buttons">
      <NavLink to={navTo}> 
        <button className="nav-button">
          {title}
        </button>
      </NavLink>
    </div>
  )
}


export default NavigationButton;