import { CounterApp } from "./components/CounterApp"
import { FormsApp } from "./components/FormsApp"
import { FechconHook } from "./components/fechconHook"

export const HooksApp = () => {
  return (
    <>
   
        <div className="container">
            <h1>Hooks App</h1>
            <hr />
            <CounterApp />
            <FormsApp />
            <FechconHook/>
        </div>
    </>
)
}
