import React from 'react';
import SiteNavigation from './SiteNavigation';
import TrendingContainer from './TrendingContainer';
import GetTopics from './GetTopics';
import '../Styling/Dashboard.css'

import { Routes, Route } from 'react-router-dom';


const Dashboard = ({user, signOut}) => {
  let trendingData = [{word: "Python", number: "+5"}, {word: "Kubernetes", number: "+5"}, {word: "Chai", number: "+5"}, {word: "Node", number: "+5"},
  {word: "Jenkins", number: "+5"}, {word: "HTML", number: "+5"}, {word: "Cypress", number: "+5"}, {word: "Mocha", number: "+5"},   
  {word: "JIRA", number: "+5"}]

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
        data={trendingData} 
        />
        <Routes>
          <Route path="*/get-topics" element={<GetTopics />}></Route>
        </Routes>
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