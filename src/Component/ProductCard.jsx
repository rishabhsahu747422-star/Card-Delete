import React from 'react'

const ProductCard = ({data,del}) => {
  
  

    return (

    <div className='bg-gray-100 shadow-lg h-80 w-60 flex flex-col  justify-between items-center p-3 mt-3'>
      <div className='h-40 w-45'>
        <img className='rounded h-full w-full object-cover' src={data.image} alt="" />
        </div>
      <h1 className='font-semibold '>{data.title}</h1>
      <h1 className='text-gray-700'>{data.category}</h1>
      <h1 className='text-green-900 '>${data.price}</h1> 
      <h3 className='text-red-700 '>⭐{data.rating.rate}</h3> 
      

      <button
      onClick={()=>{
        del(data.id)
      }}
      className='bg-blue-500 pb-0.5 pt-0.5 text-white rounded  pr-2.5 pl-2.5 border-none cursor-pointer'>Delete</button>
    </div>
  )
}

export default ProductCard
