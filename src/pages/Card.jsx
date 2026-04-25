import React from 'react'
// import "../styles/card-page.css"

const Card = ({product}) => {
    const {title , subtitle, description , image} = product;
  return (
    <div className='flex mt-3'>
        <div className='pl-[70px] w-[700px] h-[400px] bg-[#262626] text-white flex flex-col justify-center gap-5'>
            <h1 className='text-5xl'>{title}</h1>
            <h3 className='font-normal text-2xl'>{subtitle}</h3>
            <p className='w-[400px] text-white'>{description}</p>
            
        </div>
        <div className=''>
            <img src={image} alt="not-found" className='w-[800px] h-[400px]' />
        </div>
    </div>
  ) 
}

export default Card
