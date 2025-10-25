import {createContext} from 'react'
const DataContext=createContext()
const AppProvider=({children})=>{
    const data={
        username:"jaspreet",
        email:'jass83@gmail.com'
    }
    return(
        <DataContext.Provider value={data}>
            {children}
        </DataContext.Provider>
    )
}
export {AppProvider,DataContext}