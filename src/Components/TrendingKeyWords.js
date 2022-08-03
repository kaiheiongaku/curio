import React from 'react';
import '../Styling/TrendingKeyWords.css'

const TrendingKeyWords = ({word, number}) => {
  return (
    <div className='key-words'>
      <p>{word}</p>
      <button></button>
      <p>{number}</p>
    </div>
  )
}


export default TrendingKeyWords;