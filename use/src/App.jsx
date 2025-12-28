 import { Route, Routes } from "react-router-dom"
import About from "./Components/About"
import Home from "./Components/Home" 
import Fetch from "./Components/Fetch"  
import Time from "./Components/Time"
const App=()=>{
return(
    <>
    <div>
      <Home/>
      <Routes>
      <Route path='/about' element={<About/>}/>
      </Routes> 
      <Fetch/>
      <Time/>
    </div>
    </>

  )
}
export default App