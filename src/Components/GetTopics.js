import React from "react";
import InputContainer from "./InputContainer";
import TopicCardContainer from "./TopicCardContainer";
import '../Styling/GetTopics.css'

const GetTopics = () => {
  return (
    <section className="get-topic-container">
      <InputContainer />
      <TopicCardContainer />
    </section>
  )
}

export default GetTopics; 