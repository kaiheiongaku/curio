import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from "./contexts/UserContext"
import Login from "./Login"
import TrendingContainer from './TrendingContainer';
import GraphContainer from './GraphContainer';
import '../Styling/Dashboard.css'

const Dashboard = () => {
  const { handleSignOut } = useContext(UserContext)
  const userCallback = useContext(Login)
  const user = useContext(UserContext);
  console.log(user)
  useEffect(() => {
    {
      /*global google*/
    }
    google.accounts.id.initialize({
      client_id:
        process.env.REACT_APP_GOOGLE_CLIENT_ID,
      callback: userCallback
    });

    google.accounts.id.renderButton(document.getElementById("signInDiv"), {
      theme: "outline",
      size: "large"
    });
  }, []);

  let trendingData = [{word: "Python", number: "+5"}, {word: "Kubernetes", number: "+5"}, {word: "Chai", number: "+5"}, {word: "Node", number: "+5"},
  {word: "Jenkins", number: "+5"}, {word: "HTML", number: "+5"}, {word: "Cypress", number: "+5"}, {word: "Mocha", number: "+5"},
  {word: "JIRA", number: "+5"}]

  return (
    <>
      {console.log(user.user)}
      {user.user ? (
        <section className='dash-section'>
          <div className='dash-title'>
            <h1 className='d-title'>Dashboard</h1>
          </div>
          <TrendingContainer data={trendingData} />
          <GraphContainer />
          <button
              id="signOutDiv"
              type="button"
              onClick={e => handleSignOut(e)}
              className="flex flex-row justify-center items-center my-5 bg-[#2952e3] p-3 rounded-full cursor-pointer hover:bg-[#2546bd]"
            >
              <p className="text-white text-base font-semibold">Logout</p>
            </button>
        </section>

      ) : (
        <div id="signInDiv">
        </div>
      )
    }
    </>
  )
}


export default Dashboard;
