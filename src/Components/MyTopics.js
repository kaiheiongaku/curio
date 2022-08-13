import React from "react";
import TopicListContainer from "./TopicListContainer";
import '../Styling/MyTopics.css'

const MyTopics = () => {
  return (
    <section className="my-topics">
      <div className="saved-topic-top-bar">
        <h1 className="title">Saved Topics</h1>
        <div className="my-topic-filters">
          <p className="">Filters</p>
          <button className="search">Search</button>
        </div>
      </div>
      <TopicListContainer />
    </section>
  )
}


export default MyTopics;