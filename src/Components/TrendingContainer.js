import React from "react";
import TrendingKeyWords from "./TrendingKeyWords";
import '../Styling/TrendingContainer.css'

const TrendingContainer = ({data}) => {
    let allKeyWords = data.map(data => {
      return (
        <TrendingKeyWords 
          word={data.word}
          number={data.number}
          key={data.word}
          />
      )
    })

  return(
    <section className="trending-container">
      <div className="title-section">
        <h1 className="container-title">Trending Keywords</h1>
      </div>
      <div className="all-keywords">
         {allKeyWords}
      </div>
    </section>
  )
}


export default TrendingContainer; 