import React from "react";
import NavigationButton from "./NavigationButton";
import '../Styling/SiteNavigation.css'

const SiteNavigation = () => {
  return (
    <section className="site-navigation">
      <div className="static-nav-button">
        <NavigationButton
          title="Dashboard"
          navTo="/dashboard"
           />
      </div>
      <NavigationButton 
        title="Get Topics"
        navTo="/get-topics"
        />
      <NavigationButton 
        title="My Topics"
        navTo="/my-topics"
      />
      <NavigationButton 
        title="Settings"
        navTo="/settings"
      />
    </section>
  )
}


export default SiteNavigation;