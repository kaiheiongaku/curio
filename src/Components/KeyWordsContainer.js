import React from "react";
import '../Styling/KeyWordsContainer.css'
import KeyWords from "./KeyWords";

const KeyWordsContainer = ({tags}) => {
  
  let allKeyWords = tags.map((tag, index) => {
    return <KeyWords 
      keyword={tag}
      key={index}
    />
  })

  return (
    <section className="keywords-container">
        {allKeyWords}
    </section>
  )
}

export default KeyWordsContainer;