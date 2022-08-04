import React from 'react';
import SiteNavigation from './SiteNavigation';
import TrendingContainer from './TrendingContainer';
import GetTopics from './GetTopics';
import '../Styling/Dashboard.css'


const Dashboard = ({user, signOut}) => {
  let trendingData = [{word: "Python", number: "+5"}, {word: "Python", number: "+5"}, {word: "Python", number: "+5"}, {word: "Python", number: "+5"},
  {word: "Python", number: "+5"}, {word: "Python", number: "+5"}, {word: "Python", number: "+5"}, {word: "Python", number: "+5"},   
  {word: "Python", number: "+5"}]

  console.log("hello", user)
  console.log("yea?", user.email_verified)
  return (
    <section className='main-page'>
      <SiteNavigation />
      <section className='user-info'>
      {Object.keys(user).length !== 0 &&
      <button id="signOutButton" onClick={(e) => signOut(e)}>Sign Out</button>
      }
      {/* <TrendingContainer 
        data={trendingData} 
        /> */}
      <GetTopics />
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