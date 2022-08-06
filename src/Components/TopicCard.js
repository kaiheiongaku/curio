import React from "react";
import Buttons from "./Buttons";
import '../Styling/TopicCard.css';

const TopicCard = ({topic}) => {
  return (
    <article className="topic-card">
      <div className="topic-cont">
        <h1 className="topic">{topic}</h1>
      </div>
      <div className="button-lining">
        <Buttons 
          label="Add to Cart"
          className="topic-card-btn"
          />
          <Buttons 
          label="Save Topic"
          className="topic-card-btn"
          />
      </div>
    </article>
  )
}


export default TopicCard;