import React from "react";
import SettingsInput from "./SettingsInput";

const EntityInputContainer = ({section}) => {
  return (
    <section className="settings-user-input-cont">
    <h1>{section}</h1>
    <SettingsInput 
      id="setting-user-input"
      labelText="Entity Name"
      buttonText="Change Name"
      />
    <SettingsInput 
      id="setting-user-input"
      labelText="Entity Domain"
      buttonText="Change Domain"
    />
  </section>
  )
}


export default EntityInputContainer; 