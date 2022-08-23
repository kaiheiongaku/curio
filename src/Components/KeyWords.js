import React from "react";
import '../Styling/KeyWords.css'

const KeyWords = ({keyword}) => {
  return (
    <article className="tag">
      <p>
        {keyword}
        <span>x</span>
      </p>
    </article>
  )
}


export default KeyWords;