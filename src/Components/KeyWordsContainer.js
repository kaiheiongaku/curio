import React from "react";
import '../Styling/KeyWordsContainer.css'
import KeyWords from "./KeyWords";

const KeyWordsContainer = () => {
  let keywords = ["kubernetes", "python", "css", "cypress", "jest", "jenkins", "express", "node.js", "ruby on rails", "mongodb", "postman"]
  
  let allKeyWords = keywords.map(keyword => {
    return <KeyWords 
      keyword={keyword}
    />
  })

  return (
    <section className="keywords-container">
        <p>This is the keywords container</p>
        {allKeyWords}
    </section>
  )
}

export default KeyWordsContainer;