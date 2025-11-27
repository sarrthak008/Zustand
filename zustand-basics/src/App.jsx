import React from 'react'
import useStore from './store/Store'

const App = () => {

  const count = useStore((state)=>state.count)
  const inc = useStore((state) => state.inc)
  const dec =useStore(state=>state.dec)

  return (
    <div>
       <h1>Counter app</h1>
        <h2>{count}</h2>
        <button onClick={inc}>+</button>
        <button onClick={dec}>-</button>
    </div>
  )
}

export default App