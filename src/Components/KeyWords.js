import React from "react";
import '../Styling/KeyWords.css'

const KeyWords = ({keyword, deletedKeyword, removeKeyword}) => {
  return (
    <article className="tag">
      <p>
        {keyword}
        <span onClick={() => removeKeyword(deletedKeyword)}>x</span>
      </p>
    </article>
  )
}


export default KeyWords;