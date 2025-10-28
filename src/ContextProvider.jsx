import React, { createContext,useState } from 'react'



const AppProvider = createContext()


const ContextProvider = ({children}) => {
      const [name, setName] = useState("kashem joshim moin")

  return (
   <AppProvider value={{name,setName}}>
    {children}

   </AppProvider>
  )
}

export default ContextProvider;
export {AppProvider}
