import React from 'react'
import { motion } from "motion/react"
import { useNavigate } from 'react-router-dom'


const Topbar = (props) => {
  const navigate = useNavigate()


  return (
    <div className=' h-45 flex flex-row '>
        <div className='min-h-fit min-w-fit   flex flex-row mx-auto pt-15  justify-evenly'>
            <div className='min-h-fit min-w-fit w-6 flex flex-row mx-auto  '>
          <h1 className='font-extrabold text-5xl text-[#36c1bd] mx-auto'>x</h1>
        <h1 className='font-extrabold text-5xl text-[#d4a13d] mx-auto'>o</h1>
        </div>
     <div className=' mt-3 h-10 w-25 ml-15 mr-15  text-lg font-extrabold text-gray-600 bg-[#1d3641] shadow-[0_4px_6px_rgba(0,0,0,0.6)] rounded-md text-center pt-1'> {props.playerTurn}   TURN</div>
     <motion.button onClick={() => {
      navigate('/')
     }} whileTap={{scale : 0.96}} className='h-10 text-3xl pb-2 font-extrabold w-10 bg-gray-400 rounded-md mt-3'>  ⟳ </motion.button>
        </div>
        
      
    </div>
  )
}

export default Topbar
