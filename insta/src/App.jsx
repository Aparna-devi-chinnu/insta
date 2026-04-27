import './App.css'
import NavBar from './NavBar'
import PostsList from './MainPage/PostsList'
import { useState } from 'react';

function App() {
  const [activePage,setActivePage] = useState("home");
  return (
    <div className="page">
    <NavBar setActivePage = {setActivePage} />
    {activePage == "home" && <PostsList/>} 
    </div>
  )
}

export default App
