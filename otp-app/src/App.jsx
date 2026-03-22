import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
const OTP_DIGIT_COUNT = 5;


function App() {
  const [count, setCount] = useState(0)
  const [inputArr,setInputArr] = useState(new Array(OTP_DIGIT_COUNT).fill(""));
  const refArr = useRef([]);

  useEffect (()=>{
refArr.current[0]?.focus();
  },[])
 const handleOnChange = (value, index) =>{
  if(isNaN(value)) return;
  console.log(value)
  const newValue = value.trim();
  const newArr = [...inputArr]
  newArr[index] = newValue.slice(-1);
  setInputArr(newArr);    
 newValue && refArr.current[index + 1]?.focus();
 const submitssionArr =[];
 newArr.map((value)=>{
  if(value.length != 0){
    submitssionArr.push(value);
  }
 });
 if(index === newArr.length -1 && submitssionArr.length === newArr.length){
  handleSubmission(submitssionArr)
 }

 }
 const handleOnKeyDown = (value,index)=>{
  if(index===0 ) return;
  if(value.key === 'Backspace'){
  !value.target.value && refArr.current[index-1].focus();
  }

 } 
 const handleSubmission = (arr)=>{
  const isAllFilled = arr.every(item => item.trim() !== "");
  if(isAllFilled){
    console.log('submitting otp: ', arr)
  }
  console.log('arr', arr);
 }
  return (
    <div>
      <h1>Validate OTP</h1>
      {inputArr.map((input, index)=>{
      return <input key={index} className='otp-input' type="text"
      value={inputArr[index]}
      required
      ref={(input)=>(refArr.current[index]= input) }
      onChange={(event)=> {
        handleOnChange(event.target.value, index)
      }
    }
    onKeyDown={(event)=>{
      handleOnKeyDown(event, index)
    }}
       />
      })}

    </div>
  )
}

export default App
