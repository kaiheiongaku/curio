import React from "react";
import { NavLink } from 'react-router-dom'
import '../Styling/NavigationButton.css'

const NavigationButton = ({title, navTo, className}) => {
  return (
    <div className="nav-buttons">
      <NavLink to={navTo}> 
        <button className={className}>
          {title}
        </button>
      </NavLink>
    </div>
  )
}


export default NavigationButton;