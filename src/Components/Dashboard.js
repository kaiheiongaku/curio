import React from 'react';
import TrendingContainer from './TrendingContainer';
import GraphContainer from './GraphContainer';
import '../Styling/Dashboard.css'

const Dashboard = () => {
 
  let trendingData = [{word: "Python", number: "+5"}, {word: "Kubernetes", number: "+5"}, {word: "Chai", number: "+5"}, {word: "Node", number: "+5"},
  {word: "Jenkins", number: "+5"}, {word: "HTML", number: "+5"}, {word: "Cypress", number: "+5"}, {word: "Mocha", number: "+5"},   
  {word: "JIRA", number: "+5"}]
  
  return (
    <section className='dash-section'>
      <div className='dash-title'>
        <h1 className='d-title'>Dashboard</h1>
      </div>
      <TrendingContainer data={trendingData} />
      <GraphContainer />
    </section>
  )
}


export default Dashboard;