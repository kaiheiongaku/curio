import React from "react";
import NavigationButton from "./NavigationButton";
import '../Styling/UserInfoNavigation.css'

const UserInfoNavigation = () => {
  return (
    <section className="user-info-nav">
      <NavigationButton 
        title="General"
        navTo="setting"
        className="settings-nav"
        />
      <NavigationButton 
        title="Account"
        navTo="setting"
        className="settings-nav"
      />
      <NavigationButton 
        title="Privacy"
        navTo="setting"
        className="settings-nav"
      />
    </section>
  )
}

export default UserInfoNavigation; 