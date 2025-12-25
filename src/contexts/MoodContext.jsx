//import { Children } from "react";
import { createContext, useEffect, useState } from "react";

export const MoodContext = createContext() ;

export function MoodProvider({children}){
    const[ mood,setMood ] = useState(()=>{
        return localStorage.getItem("mood") || "light" ;
    });

    useEffect(()=>{
        localStorage.setItem("mood",mood);
    },[mood]);

    return(
        <MoodContext.Provider value={{mood,setMood}}>
            {children}
        </MoodContext.Provider>
    )
}