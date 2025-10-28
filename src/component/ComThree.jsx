
import React,{useContext} from 'react'
import {AppProvider} from "../ContextProvider"

const ComThree = () => {
    const {name,setName} = useContext(AppProvider)

  return (
    <div className='text-center py-40 px-auto text-5xl'>
        
      <h1 className='pb-8'>hello world</h1>
      <h2 className='pb-8'>my name is : {name} </h2>
      <button onClick={()=> setName("me you them")} className='bg-amber-400 px-4 py-2 rounded-3xl '>change</button>
    
    </div>
  )
}

export default ComThree
