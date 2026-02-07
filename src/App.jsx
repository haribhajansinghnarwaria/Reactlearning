import './App.css'
import { useCallback, useEffect, useState,useRef  } from 'react'

function App() {

  const [pLength , SetpLength] = useState(8);
  const [numbersCheck, SetnumbersCheck] = useState(false);
  const [charsCheck, SetcharsCheck] = useState(false);
  const [password, Setpassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null);

  const PasswordGenrator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let numb = "0123456789";
    let specialChars = "!@#$%^&*(){}[]"
    let pass = "";
    if(numbersCheck) str += numb ;
    if(charsCheck) str += specialChars;
    for(let i = 1 ; i <= pLength ; i++){
       let charAt = Math.floor(Math.random() * str.length + 1) 
       pass += str.charAt(charAt);
    }
    Setpassword(pass);

}, [pLength, numbersCheck,charsCheck])

const copyPasswordToClipboard = useCallback(() => {
  passwordRef.current?.select(); // to select the value which will get copied
  passwordRef.current?.setSelectionRange(0,999);
  window.navigator.clipboard.writeText(password);
}, [password])

useEffect (() => {
  PasswordGenrator()
}, [length, numbersCheck,charsCheck, PasswordGenrator])
 return (
    <>
   <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
    <h1 className = "text-white text-center my-3">Password generator</h1>
    <div className = "flex-shadow rounded-lg overflow-hidden mb-4 ai-style-change-1">
      <input 
        type = "text"
        value = {password}
        className= "outline-none w-full py-1 px-3 bg-white"
        placeholder = "Password"
        readOnly
        ref = {passwordRef}
      />
      <button className = "outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0" onClick={copyPasswordToClipboard}>Copy</button>
    </div>
    <div className = "flex text-sm gap-x-2">
      <div className = "flex items-cemter gap-x-1">
        <input type="range" min = {6} max = {15} value = {pLength} className = "cursor-pointer" 
        onChange = {(e) => {SetpLength(e.target.value)}}
        />
        <label>Length : {pLength}</label>

      </div>
      <div className= "flex items-center gap-x-1">
        <input type="checkbox"
        defaultChecked = {charsCheck}
        onChange={() => {SetcharsCheck((prev) => !prev)}} 
         />
         <label htmlFor="charInput">Chars</label>
      </div>
      <div className='flex items-center gap-x-1'>
        <input type= "checkbox"
        defaultChecked = {numbersCheck} 
        onChange = {() => {SetnumbersCheck((prev) => !prev)}}
        />
        <label htmlFor="numberInput">numbers</label>
      </div>

    </div>

   </div>
    </>

  )
}

export default App
