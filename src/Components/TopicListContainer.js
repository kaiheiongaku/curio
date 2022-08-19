import React from "react";
import Topics from "./Topics";
import '../Styling/TopicListContainer.css';

const TopicListContainer = () => {
  let topics = ["Once upon a time", "there was a developer", "who loved ginger bread", "and edible homes.", "she loved frosting",
"and all sorts of sprinkles", "all her little dog, too", "Once upon a time", "there was a developer", "who loved ginger bread", "and edible homes.", "she loved frosting",
"and all sorts of sprinkles", "all her little dog, too"]

let allTopics = topics.map(topic => {
  return (
    <Topics 
     title={topic}
     creationDate={Date.now()}
     genDate={Date.now()}
     />
  )
})
  return (
    <section className="topic-list-container">
      <div className="topic-list-top-bar">
        <p>Topics</p>
        <div className="topic-dates">
          <p>Keywords Used</p>
          <p>Generation Date</p>
        </div>
      </div>
    {allTopics}
    </section>
  )
}

export default TopicListContainer;