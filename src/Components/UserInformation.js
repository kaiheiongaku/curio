import React from "react";
import '../Styling/UserInformation.css'
import EntityInputContainer from "./EntityInputContainer";
import PersonalInputContainer from "./PersonalInputContainer";

const UserInformation = () => {
  return (
    <section className="user-information">
      <PersonalInputContainer
        section="Personal"
        />
      <EntityInputContainer 
        section="Entity"
      />
    </section>
  )
}

export default UserInformation; 