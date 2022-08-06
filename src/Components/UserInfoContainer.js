import React from "react";
import UserInfoNavigation from "./UserInfoNavigation";
import UserInformation from "./UserInformation";
import '../Styling/UserInfoContainer.css'

const UserInfoContainer = () => {
  return (
    <section className="user-info-container">
      <UserInfoNavigation />
      <UserInformation />
    </section>
  )
}


export default UserInfoContainer; 