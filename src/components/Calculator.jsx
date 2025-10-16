import React, { useState } from 'react'

function Calculator () {
  const [num1, setNum1]= useState()
   const [num2, setNum2]= useState()
   const [result,setResult] = useState(0)
   console.log(num1, "num1")
   console.log(num2,"num2")

  function handleAdd(){
    const add = Number(num1)+Number(num2)
    setResult (add)
  }

   function handleSubstraction(){
    const sub = Number(num1)-Number(num2)
    setResult (sub)
  }

   function handleMultiplication(){
    const multi = Number(num1)*Number(num2)
    setResult (multi)
  }

   function handleDivision(){
    const div = Number(num1)/Number(num2)
    setResult (div)

   }
  

  return (
    <>
    <h1 className='text-center'> Calculator</h1>
    <div className='container w-50 text-center'>
      <input type='number' onChange={(e)=>setNum1(e.target.value)}></input>
      <input type='number'onChange={(e)=>setNum2(e.target.value)} />
      <div style={{height:"30"}}>{result}</div>
      <div className='d-flex justify-content-between w-25 mx-auto my-auto my-2'>
      <button className='btn btn-primary ' onClick={handleAdd}>+</button>
      <button className='btn btn-primary' onClick={handleSubstraction}>-</button>
      <button className='btn btn-primary' onClick={handleMultiplication}>*</button>
      <button className='btn btn-primary'onClick={handleDivision}>/</button>
    </div>
    </div>
      
    </>
  )
}

export default Calculator
