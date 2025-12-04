import React,{useState,useRef,useEffect} from 'react';
function Stopwatch(){
const[isRunnig,setisRunnig]=useState(false);
const[elapsedTime,setelapsedTime]=useState(0);
const IntervelIdRef=useRef(null);
const startTimeRef=useRef(0);

useEffect(()=>{
    if(isRunnig){
       IntervelIdRef.current= setInterval(() => {
        setelapsedTime(Date.now()-startTimeRef.current)
            }, 10);
    }

    return()=>
       clearInterval(IntervelIdRef.current)
    

},[isRunnig])


function start(){
setisRunnig(true);
startTimeRef.current=Date.now()-elapsedTime;
}

function stop(){
   setisRunnig(false);
 
}

function reset(){
    setelapsedTime(0);
   setisRunnig(false);

    
}

function formatTime(){
  //let hours=Math.floor(elapsedTime/(1000 * 60 * 60));
  let minutes=Math.floor(elapsedTime/(1000 * 60) % 60);
  let seconds=Math.floor(elapsedTime/(1000) % 60);
  let millisec=Math.floor((elapsedTime % 1000) / 10);



  minutes=String(minutes).padStart(2,'0');
  seconds=String(seconds).padStart(2,'0');
  millisec=String(millisec).padStart(2,'0');


   return `${minutes}:${seconds}:${millisec}` ;
}


return(<>

<div className="stopWatch">
  <div className='display'>{formatTime()}</div>
     <div className='Btn-controls'>
        <button className='start-btn'  onClick={start}>Start</button>
        <button className='stop-btn'  onClick={stop}>Stop</button>
        <button className='reset-btn'  onClick={reset}>Reset</button>

     </div>
</div>

    </>)
}
export default Stopwatch



// App.jsx 

/*  
import Stopwatch from './Stopwatch.jsx';


function App() {
  return(
    <div>
      <Stopwatch/>
    </div>
   
  )
}
export default App; */