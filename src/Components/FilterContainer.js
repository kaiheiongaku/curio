import React from "react";
import FilterInput from "./FilterInput";
import '../Styling/FilterContainer.css'

const FilterContainer = () => {
  return (
    <section className="filter">
      <div>
        <h2>Filters:</h2>
      </div>
      <div className="filter-container">
      <FilterInput 
        name="Complexity"
        type="checkbox"
        id="switch-button"
        labelClass="switch"
        spanClass="slider round"
        />
        <FilterInput 
        name="Length"
        type="checkbox"
        id="switch-button"
        labelClass="switch"
        spanClass="slider round"
        />
        <FilterInput 
        name="Language"
        type="checkbox"
        id="switch-button"
        labelClass="switch"
        spanClass="slider round"
        />
      </div>
    </section>
  )
}


export default FilterContainer;