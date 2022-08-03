import React from "react";
import TrendingKeyWords from "./TrendingKeyWords";
import '../Styling/TrendingContainer.css'

const TrendingContainer = ({words, numbers}) => {
  let allKeyWords = words.map(word => {
    return (
      <TrendingKeyWords 
        word={word}
        />
    )
  })


  return(
    <section className="trending-container">
      <div className="title-section">
        <h1>Trending Keywords</h1>
      </div>
      <div className="all-keywords">
         {allKeyWords}
      </div>
    </section>
  )
}


export default TrendingContainer; 