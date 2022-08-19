import React from "react";
import NavigationButton from "./NavigationButton";
import '../Styling/SiteNavigation.css'

const SiteNavigation = () => {
  return (
    <section className="site-navigation">
      {/* <div className="static-nav-button">
        <NavigationButton
          title="Dashboard"
          navTo="dashboard"
          className="site-nav"
           />
      </div> */}
      <NavigationButton 
        title="My Topics"
        navTo="my-topics"
        className="site-nav"
        />
      {/* <NavigationButton 
        title="Settings"
        navTo="settings"
        className="site-nav"
        /> */}
        <NavigationButton 
          title="Back To Main"
          navTo=""
          className="site-nav"
          />
    </section>
  )
}


export default SiteNavigation;