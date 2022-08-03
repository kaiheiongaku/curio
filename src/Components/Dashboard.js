import React from 'react';
import SiteNavigation from './SiteNavigation';
import TrendingContainer from './TrendingContainer';
import '../Styling/Dashboard.css'


const Dashboard = ({user, signOut}) => {

  let words = ["Python", "Kubernetes", "Css", "HTML", "VS Code", "Node", "Express", "Cypress", "Jenkins"]
  let numbers = [6, 7, 8, 9, 6, 7, 9]

  console.log("hello", user)
  console.log("yea?", user.email_verified)
  return (
    <section className='main-page'>
      <SiteNavigation />
      <section className='user-info'>
      {Object.keys(user).length !== 0 &&
      <button id="signOutButton" onClick={(e) => signOut(e)}>Sign Out</button>
      }
      <TrendingContainer 
        words={words} 
        numbers={numbers}
        />
      {/* { user &&
        <div className="user-info-display">
          <img src={user.picture} alt="users-pic"/>
          <h3>{user.name}</h3>
        </div>} */}
      </section>
    </section>
  )
}

export default Dashboard;