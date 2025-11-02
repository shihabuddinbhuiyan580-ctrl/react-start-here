import { useState } from "react"

 export default function Batsman(){
    let [runs,  SetRuns]= useState(0);
    const handleSingle =() =>{
        const updatedRuns =runs+1;
         SetRuns(updatedRuns);
    }
    const handleSix = ()=>{
        const updatedRuns =runs+6;
        SetRuns(updatedRuns);
    }



    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
 }