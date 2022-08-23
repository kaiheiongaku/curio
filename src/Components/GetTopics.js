import React from "react";
import InputContainer from "./InputContainer";
import TopicCardContainer from "./TopicCardContainer";
import '../Styling/GetTopics.css'

const GetTopics = ({userInfo}) => {
  return (
    <section className="get-topic-container">
      <div className='get-topic-title'>
       <h1 className="g-title">Get Topics</h1>
       <p>{userInfo}</p>
     </div>
     <div className="user-eng-section">
      <InputContainer />
      <TopicCardContainer />
     </div>
    </section>
  )
}

export default GetTopics; 