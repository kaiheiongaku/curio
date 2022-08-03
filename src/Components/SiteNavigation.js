import React from "react";
import NavigationButton from "./NavigationButton";
import '../Styling/SiteNavigation.css'

const SiteNavigation = () => {
  return (
    <section className="site-navigation">
      <div className="static-nav-button">
        <NavigationButton
          title="Dashboard
          " />
      </div>
      <NavigationButton 
        title="Get Topics"
        />
      <NavigationButton 
        title="My Topics"
      />
      <NavigationButton 
        title="Settings"
      />
    </section>
  )
}


export default SiteNavigation;