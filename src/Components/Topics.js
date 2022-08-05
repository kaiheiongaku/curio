import React from 'react';
import Buttons from './Buttons';
import '../Styling/Topics.css'

const Topics = ({title, creationDate, genDate}) => {
  return (
    <article className='topic-info'>
      <div className='topic-title'>
        <h4>{title}</h4>
      </div>
      <div className='creation-date'>
      <p>{creationDate}</p>
      </div>
      <div className='gen-date'>
      <p>{genDate}</p>
      </div>
      <Buttons
        label="Add To Cart"
        className="topic-list" 
        />
    </article>
  )
}

export default Topics;