import Buttons from "./buttons"
import React from "react"
export default function Main(){
    let arr=React.useRef([true,true,true,true,true,true,true,true,true,true])
    const reset=React.useRef(true)
    
    const [rollit,setDice]=React.useState(true)
    React.useEffect(()=>{
        reset.current=true
    })
    return(
        <main>
            <h1>Tenzies</h1>
            <hr />
            <p>TENZI is a fast-paced dice game that's fun, easy to learn, and great for all ages. Players race to roll 10 dice to match the same number, shouting “TENZI!” to win. With simple rules, colorful dice, and 77 gameplay variations, it's perfect for family game nights, classrooms, and parties.</p>
            <div className="buttonGrid">
               {arr.current.map((f,index)=>{
                    return <Buttons key={index} id={index} arr={arr} reset={reset}/>
               })}
            </div>
            <button onClick={()=>{
                
                setDice(!rollit)
            }} className="roll">ROll</button>
            <button className="reset" onClick={()=>{
                reset.current=!reset.current
                setDice(!rollit)
            }}>Reset</button>
        </main>
    )
}