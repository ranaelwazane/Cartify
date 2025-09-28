import React, { useContext } from 'react'
import { CounterContext } from '../../Context/CountContext/CountCountext'

export default function Child() {
    let {count}= useContext(CounterContext)
  return (<>
      <div>Child</div>
      <p>{count}</p>
  </>

  )
}
