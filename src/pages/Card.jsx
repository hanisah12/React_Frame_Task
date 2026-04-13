import React from 'react'
import "../styles/card-page.css"

const Card = ({product}) => {
    const {title , subtitle, description , image} = product;
  return (
    <div className='code-all'>
        <div className='code'>
            <h1 className='title'>{title}</h1>
            <h3 className='sub-title'>{subtitle}</h3>
            <p className='description'>{description}</p>
            
        </div>
        <div className='code-1'>
            <img src={image} alt="not-found" className='img' />
        </div>
    </div>
  )
}

export default Card
