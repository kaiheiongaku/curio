import React from 'react';
import SiteNavigation from './SiteNavigation';
import TrendingContainer from './TrendingContainer';
import GetTopics from './GetTopics';
import Settings from './Settings';
import '../Styling/MainPage.css'

import { Routes, Route} from 'react-router-dom';
import MyTopics from './MyTopics';
import Dashboard from './Dashboard';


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

        <Routes>
          <Route exact path="dashboard" element={ <GetTopics /> }></Route>
          {/* <Route exact path="get-topics" element={ <GetTopics />}></Route> */}
          <Route exact path="my-topics" element={ <MyTopics />}></Route>
          <Route exact path="settings" element={ <Settings />}></Route>
          </Routes>
        
    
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