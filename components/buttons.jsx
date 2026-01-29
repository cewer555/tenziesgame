import React, { useEffect } from "react"
export default function Buttons({id,arr,reset}){
    let temp=React.useRef(null)

    let [toggle,func]=React.useState(true)
    let bod=Math.round(Math.random()*10+0.5)
    if(!toggle&&!reset.current){
        
        
            console.log("toggle when reset click:",toggle)
            arr.current.forEach((i,index)=>{
               arr.current[index]=bod 
            })

       handleClick()
        }
    function handleClick(){
        let count=0
       temp.current=reset.current?document.querySelector(`.f${id}`).innerText:null
       
        document.querySelector(`.f${id}`).style.backgroundColor=toggle?"springgreen":"white"
        arr.current[id]=document.querySelector(`.f${id}`).innerText
        let first=arr.current[0]
        arr.current.forEach((i)=>{
            if(i===first)
                count++
        })
        if(count==10)
            alert("you won")
        func(!toggle)
        
        
    }
    React.useEffect(()=>{
        if(toggle)
            temp.current=null
        
    },[toggle])
    return(
        <button onClick={
            handleClick} className={`f${id} dice`} >{toggle?temp.current?temp.current:bod:temp.current}</button>
    )
}