import React from "react";
import '../Styling/KeyWordsContainer.css'
import KeyWords from "./KeyWords";

const KeyWordsContainer = ({keyword, setKeyword}) => {

  const removeKeyword = (removedIndex) => {
    const newKeywords = keyword.filter((keyword, index) => index !== removedIndex)
    setKeyword(newKeywords)
  }
  
  let allKeyWords = keyword.map((keyword, index) => {
    return <KeyWords 
      keyword={keyword}
      key={index}
      deletedKeyword={index}
      removeKeyword={removeKeyword}
    />
  })

  return (
    <section className="keywords-container">
        {allKeyWords}
    </section>
  )
}

export default KeyWordsContainer;