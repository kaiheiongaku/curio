import React from 'react';
import TrendingContainer from './TrendingContainer';

const Dashboard = () => {
 
  let trendingData = [{word: "Python", number: "+5"}, {word: "Kubernetes", number: "+5"}, {word: "Chai", number: "+5"}, {word: "Node", number: "+5"},
  {word: "Jenkins", number: "+5"}, {word: "HTML", number: "+5"}, {word: "Cypress", number: "+5"}, {word: "Mocha", number: "+5"},   
  {word: "JIRA", number: "+5"}]
  
  return (
    <TrendingContainer data={trendingData} />
  )
}


export default Dashboard;