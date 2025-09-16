import React from 'react'
import { FaAngleUp } from "react-icons/fa6";

interface ScrollbarProps {
  darkMode: boolean;
}

const Scollbar : React.FC<ScrollbarProps> = ({ darkMode }) =>  {

  return (
    <div>
           <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 w-12 h-12 rounded-full ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white flex items-center justify-center shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 cursor-pointer`}
      >
   <FaAngleUp />
      </button>
    </div>
  )
}

export default Scollbar