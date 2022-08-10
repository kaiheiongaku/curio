import React from "react";
import SettingsInput from "./SettingsInput";

const PersonalInputContainer = ({section}) => {
  return (
    <section className="settings-user-input-cont">
      <h1>{section}</h1>
      <SettingsInput 
        id="setting-user-input"
        labelText="Name"
        buttonText="Change Name"
        />
      <SettingsInput 
        id="setting-user-input"
        labelText="Email"
        buttonText="Change Email"
      />
    </section>

  )
}


export default PersonalInputContainer;

