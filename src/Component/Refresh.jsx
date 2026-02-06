import React from 'react'
import { IoFootballSharp } from 'react-icons/io5'

const Refresh = () => {
  return (
    <>
    <div>
        <button onClick={() => window.location.reload()} className='bg-green-600 rounded-full p-.5 fixed bottom-5 right-5 shadow-lg hover:bg-green-700 transition-colors duration-300 cursor-pointer z-50'>
            <IoFootballSharp className='text-white text-2xl'/>
        </button>
    </div>
    </>
  )
}

export default Refresh