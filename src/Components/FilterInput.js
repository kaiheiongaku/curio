import React from 'react';
import '../Styling/FilterInput.css'

const FilterInput = ({name, type, labelClass, spanClass, id}) => {
  return (
    <>
    <p className='filter-title'>{name}</p>
    <label className={labelClass}>
      <input 
        id={id}
        type={type}
        design={labelClass}
        />
        <span className={spanClass}></span>   
        </label>
    </>
  )
}

export default FilterInput; 