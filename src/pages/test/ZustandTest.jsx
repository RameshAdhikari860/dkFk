import { Button } from '@/components/ui/button'
import { useCount } from '@/hooks/useCount'
import React from 'react'

const ZustandTest = () => {

const count =     useCount((state)=>state.Counts)






  return (
    <div>{count}
    
    <div>
        <Button >Increse + 1</Button>
    </div>
    
    </div>
  )
}

export default ZustandTest