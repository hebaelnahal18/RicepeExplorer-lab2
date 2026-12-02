import { Route, Routes } from "react-router"
import Home from "./Components/Home"
import Navbar from "./Components/Navbar"
import SingleRecipePage from "./page/SingleRecipePage"
import RecipeCard from "./Components/RecipeCard"


function App() {
  

  return (
<>
<Navbar/>
<Routes>
  <Route path="/" element={<Home/>} />
  <Route path="category/:strCategory" element={<SingleRecipePage/>} />
  <Route path='category' element={<RecipeCard/>}/>
</Routes>
</>
  )
}

export default App
