import React, { useState } from "react";
import InputContainer from "./InputContainer";
import TopicCardContainer from "./TopicCardContainer";
import '../Styling/GetTopics.css'

//We can call the tags here, get and set them here.

const GetTopics = ({userInfo}) => {

  const [ keyword, setKeyword ] = useState(['yes', 'no', 'maybe', 'so', 'conjunction', 'junction', 'whats', 'your', 'function'])

  const removeKeyword = () => {
    console.log("Hello")
  }

  return (
    <section className="get-topic-container">
      <div className='get-topic-title'>
       <h1 className="g-title">Get Topics</h1>
       <p>{userInfo}</p>
     </div>
     <div className="user-eng-section">
      <InputContainer 
        keyword={keyword}
        setKeyWord={setKeyword}
        removeKeyword={removeKeyword}
        />
      <TopicCardContainer />
     </div>
    </section>
  )
}

export default GetTopics; 