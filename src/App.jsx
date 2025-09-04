import React, { useEffect, useState } from 'react'
import { motion } from "motion/react"
import { animate } from 'motion'
import { useNavigate } from 'react-router-dom'

const App = () => {
  const navigate = useNavigate()
  const [count , setcount ] = useState()
  const [token , settoken] = useState()

  return (
   <div className=' min-h-screen flex flex-col bg-[rgba(26,43,52,255)]'>
      <div className='h-50  w-full mx-auto pt-35' >
        <div className='min-h-fit min-w-fit w-6 flex flex-row mx-auto '>
          <h1 className='font-extrabold text-5xl text-[#36c1bd] mx-auto'>x</h1>
        <h1 className='font-extrabold text-5xl text-[#d4a13d] mx-auto'>o</h1>
        </div>
      </div>
      <div className=' h-80 w-90 mx-auto mt-8 rounded-2xl flex flex-col bg-[#1d3641]'>
       <h1 className='text-lg font-extrabold text-gray-500 tracking-wider mx-auto mt-5'>PiCK PLAYER'S SIGN</h1>
       <div className=' h-34 w-84 mx-auto mt-10 rounded-2xl flex flex-row bg-[rgba(26,43,52,255)]  pl-3 pr-3 pt-3'>
        <pre className='text-8xl pl-13 font-extrabold'>x  o</pre>
<motion.button  className='h-28 w-38 rounded-2xl  text-8xl font-extrabold pb-12 border-1 fixed bg-gray-400 opacity-30' animate={{x : count}}  transition={{duration : 0.5}} onClick={() => {
         if(count == 0){
          setcount(160)
          settoken(1)
         }else{
          setcount(0)
          settoken(0)
         }
        }}></motion.button>
       </div>
       <h1  className='text-lg font-extrabold text-gray-500 tracking-wider mx-auto mt-10'>REMEMBER X GOES FIRST</h1>
      </div>
      <motion.button onClick={() => {
        navigate('/game',{state : token})
      }} whileTap={{scale : 0.96}}className='bg-[#d4a13d] h-16 font-extrabold w-85 mx-auto mt-15 rounded-lg'>START GAME</motion.button>
   </div>
  )
}

export default App
