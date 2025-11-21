import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const currencies = [
  {value:'USD', label:'USD'},
  {value:'EUR', label:'EUR'},
  {value:'ILS', label:'ILS'},
  {value:'GPT', label:'GPT'}
]

function App() {
  const [count, setCount] = useState(0)
  const [amount, setAmount] = useState(0)
  const [srcCurrency, setSrcCurrency] = useState("USD")
  const [targetCurrency, setTargetCurrency] = useState("ILS")
  const [result, setResult] = useState("0")



  const handelFromSelect = (e) =>{
    setSrcCurrency(e.target.value)
  }

  const handelToSelect = (e) =>{
    setTargetCurrency(e.target.value)
  }

  const handelConvert = async() => {
    console.log(amount)
    console.log(srcCurrency)
    console.log(targetCurrency)

    const API_URL = import.meta.env.VITE_BASE_API_URL
    const response = await fetch(`${API_URL}/convert`, 
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          "amount": amount,
          "from": srcCurrency,
          "to": targetCurrency
        })
      }
    )

    const data = await response.json()
    setResult(data.converted)
  }
  


  return (
  <div>

    <h1>Currency Converter</h1>

    <div>
      <input id='amountInput' placeholder='Amount' type='number' onChange={(e)=>{setAmount(e.target.value)}}></input>

      <select id='fromSelectInput' onChange={handelFromSelect} value={srcCurrency}>
        {
          currencies.map((currency) => {
            return <option key={currency.value} value={currency.value}>{currency.label}</option>
          })
        }
      </select>

      <select id='toSelectInput' onChange={handelToSelect} value={targetCurrency}>
        {
          currencies.map((currency) => {
            return <option key={currency.value} value={currency.value}>{currency.label}</option>
          })
        }
      </select>
    </div>

    <div>
      <button id="convertButton" onClick={handelConvert}>Convert</button>
    </div>

    <div>
      <p>{result}</p>
    </div>

  </div>
  
  )
}

export default App
