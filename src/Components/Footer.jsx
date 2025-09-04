import React from 'react'

const Footer = (props) => {
  return (
    <div className=' mt-25 boredr-white min-h-content min-w-screen flex flex-row justify-evenly'>
      <div className='h-15 w-30 rounded-md bg-[#36c1bd]'>
        <div className=' h-5 w-25 mx-auto text-md text-center font-bold '>PLAYER X</div>
        <div className='text-2xl font-extrabold  mx-auto text-center '>{props.scorex}</div>
      </div>
       <div className=' h-15 w-30 rounded-md bg-gray-500'>
        <div className=' h-5 w-25 mx-auto text-md text-center font-bold '>DRAW</div>
        <div className='text-2xl font-extrabold  mx-auto text-center '>{props.draw}</div>
      </div>
       <div className='h-15 w-30 rounded-md bg-[#d4a13d]'>
        <div className=' h-5 w-25 mx-auto text-md text-center font-bold '>PLAYER O</div>
        <div className='text-2xl font-extrabold  mx-auto text-center '>{props.scorey}</div>
      </div>
    </div>
  )
}

export default Footer
