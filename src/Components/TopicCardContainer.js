import React from "react";
import '../Styling/TopicCardContainer.css'
import TopicCard from "./TopicCard";

const TopicCardContainer = () => {

let topics = ["Once upon a time", "there was a developer", "who loved ginger bread", "and edible homes.", "she loved frosting",
"and all sorts of sprinkles", "all her little dog, too"]

let allTopics = topics.map((topic, index) => {
  return (
    <TopicCard 
     topic={topic}
     key={index}

     />
  )
})
  return (
    <section className="topic-card-container">
      {allTopics}
    </section>
  )
}


export default TopicCardContainer;