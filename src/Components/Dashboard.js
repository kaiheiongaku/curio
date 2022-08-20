import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from "./contexts/UserContext"
import { gql, useQuery, useMutation } from "@apollo/client";
import TrendingContainer from './TrendingContainer';
import GraphContainer from './GraphContainer';
import SiteNavigation from './SiteNavigation';
import GetTopics from './GetTopics';
import MyTopics from './MyTopics';
import { Route, Routes } from 'react-router-dom';
import '../Styling/Dashboard.css'
import '../Styling/MainPage.css'

const GET_USER_PROFILE = gql`
  query userByEmail($email: String!) {
    user(email: $email) {
      id
      email
      isAdmin
    }
  }
`;

const Dashboard = () => {
  const { handleSignOut, userCallback } = useContext(UserContext)
  const user = useContext(UserContext);
  const email = user?.user?.email

  const { data } = useQuery(GET_USER_PROFILE, { variables: { email } });

  let trendingData = [{word: "Python", number: "+5"}, {word: "Kubernetes", number: "+5"}, {word: "Chai", number: "+5"}, {word: "Node", number: "+5"},
  {word: "Jenkins", number: "+5"}, {word: "HTML", number: "+5"}, {word: "Cypress", number: "+5"}, {word: "Mocha", number: "+5"},
  {word: "JIRA", number: "+5"}]



  return (
    <>
    <div id="signInDiv">
    </div>
      {user.user && (
         <section className='main-page'>
          <SiteNavigation />
          <section className='user-info'>
          <Routes>
          <Route exact path="/" element={ <GetTopics /> }></Route>
          {/* <Route exact path="get-topics" element={ <GetTopics />}></Route> */}
          <Route exact path="my-topics" element={ <MyTopics />}></Route>
          {/* <Route exact path="settings" element={ <Settings />}></Route> */}
          </Routes>
            {/* <h1 className='d-title'>Dashboard</h1>
          <div className='dash-title'>
          </div> */}
          </section>
          {/* <TrendingContainer data={trendingData} /> */}
          {/* <GraphContainer /> */}
          <button
              id="signOutDiv"
              type="button"
              onClick={e => handleSignOut(e)}
              className="flex flex-row justify-center items-center my-5 bg-[#2952e3] p-3 rounded-full cursor-pointer hover:bg-[#2546bd]"
            >
              <p className="text-white text-base font-semibold">Logout</p>
            </button>
        </section>
      )}
    </>
  )
}

export default Dashboard;
