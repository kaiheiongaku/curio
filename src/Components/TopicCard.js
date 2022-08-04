import React from "react";
import Buttons from "./Buttons";
import '../Styling/TopicCard.css';

const TopicCard = ({topic}) => {
  return (
    <article className="topic-card">
      <h1>{topic}</h1>
      <Buttons 
        label="Add to Cart"
        className="topic-card-label"
        />
        <Buttons 
        label="Save Topic"
        className="topic-card-label"
        />
    </article>
  )
}


export default TopicCard;