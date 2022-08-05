import React from 'react';
import SiteNavigation from './SiteNavigation';
import TrendingContainer from './TrendingContainer';
import GetTopics from './GetTopics';
import '../Styling/MainPage.css'

import { Routes, Route} from 'react-router-dom';
import Dashboard from './DashBoard';
import MyTopics from './MyTopics';


const MainPage = ({user, signOut}) => {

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

        {/* <Dashboard /> */}
           {/* <GetTopics /> */}
           <MyTopics />
    
      {/* { user &&<
        <div className="user-info-display">
          <img src={user.picture} alt="users-pic"/>
          <h3>{user.name}</h3>
        </div>} */}
      </section>
    </section>
  )
}

export default MainPage;