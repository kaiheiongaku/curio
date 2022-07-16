import React from 'react';

const Dashboard = ({user, signOut}) => {
  console.log("hello", user)
  console.log("yea?", user.email_verified)
  return (
    <section>
    {Object.keys(user).length !== 0 &&
    <button id="signOutButton" onClick={(e) => signOut(e)}>Sign Out</button>
    }
    { user &&
      <div>
        <img src={user.picture} alt="users-pic"/>
        <h3>{user.name}</h3>
      </div>}
      </section>
  )
}

export default Dashboard;