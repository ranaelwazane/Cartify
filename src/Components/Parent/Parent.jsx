import React, { useState , useContext} from 'react'
import Child from "../Child/Child";
import { CounterContext } from '../../Context/CountContext/CountCountext';

export default function Parent() {
let {count, setCount}=useContext(CounterContext);
console.log(count);
function handleChangeCount(){
    setCount(Math.random);
}


  return (<>
      <div>Parent</div>
      <p className='bg-green-700 text-white'>{count}</p>
      <button onClick={handleChangeCount}>Change count</button>

  </>)

}
