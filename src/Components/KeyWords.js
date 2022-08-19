import React from "react";


const KeyWords = ({keyword}) => {
  return (
    <article className="tag">
      <p>
        {keyword}
        <span>X</span>
      </p>
    </article>
  )
}


export default KeyWords;