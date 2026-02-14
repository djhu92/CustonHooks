
import { useCounter } from '../hooks/useCounter'
export const CounterApp = () => {

 const { counter, increment, decrement, reset, } = useCounter(0)

  return (
    <>
      <div className="text-center">
        <h1>Contador <span>{counter}</span></h1>
         <button type="button" className="btn btn-primary" onClick={() => increment()}>+1</button>
         <button type="button" className="btn btn-danger" onClick={() => reset()}>Reset</button>
         <button type="button" className="btn btn-primary" onClick={() => decrement(1,false)}>-1</button>
      </div>     
     </>
  )
}
