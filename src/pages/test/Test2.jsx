import { Button } from '@/components/ui/button'
import { decrement, increment } from '@/store/slices/counterSlice'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Test2 = () => {

    const count = useSelector((state)=>state.counter.count)
    const dispatch = useDispatch()

  return (
     <div className='h-screen flex items-center justify-center gap-20 flex-col'>
        <div>

    <h1> {count}</h1>  
        </div>
<div>
    <Button onClick={()=>dispatch(increment())} >Increase + 1</Button>

</div>
    <Button  onClick={()=>dispatch(decrement())} >Decrease - 1</Button>

    </div>
  )
}

export default Test2