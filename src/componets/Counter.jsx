import React from 'react'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {increment,decrement,incrementByAmount,decrementByAmount} from '../redux/features/counterSlice'

export default function Counter() {
  const [amount, setAmount] = useState('')
  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value)
  return (
    <div id='app'>
      <h1 className="text-3xl font-bold">Counter App</h1>
      <h1 className="text-5xl">{count}</h1>
      <div id="container">
        <div>
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} placeholder='Enter a number' />
        </div>
        <div className="button-group">
          <button onClick={() => dispatch(increment())}>Increment</button>
          <button onClick={() => dispatch(decrement())}>Decrement</button>
          <button onClick={() => dispatch(incrementByAmount(amount))}>Increment by Amount</button>
          <button onClick={() => dispatch(decrementByAmount(amount))}>Decrement by Amount</button>
          <button onClick={() => {
            setAmount('')
            dispatch({ type: 'counter/reset' })
          }}>Reset</button>
        </div>
      </div>
    </div>
  )
}
