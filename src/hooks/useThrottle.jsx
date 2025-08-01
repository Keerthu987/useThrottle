import { useState,useRef,useEffect }  from 'react'

const useThrottle = (value,delay) => {
      const [throttledValue, setThrottledValue] = useState(value);
      const lastexe=useRef(Date.now())

      useEffect(()=>{
  const handler=setTimeout(() => {
    const now=Date.now()
    const timeelapsed=now-lastexe.current

    if(timeelapsed>=delay){
        setThrottledValue(value);
        lastexe.current=now;
    }
    
  }, delay-(Date.now()-lastexe.current));
  return ()=>clearTimeout(handler)
      },[value,delay])

  return throttledValue
}

export default useThrottle
