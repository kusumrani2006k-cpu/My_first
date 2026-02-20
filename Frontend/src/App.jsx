import { Profiler, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './components/Home'
import Create from './components/Create'
import Read from './components/Read'
import Edit from './components/Edit'
import Profile from './components/Profile'
import FileUpload from './components/FilleUpload'


function App() {
 

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
       <Route path='/create' element={<Create/>}></Route>
      
       <Route path='/read/:id' element={<Read/>}></Route>
       <Route path='/edit/:id' element={<Edit/>}></Route>
        <Route path='/Profile/' element={<Profile/>}></Route>
         <Route path='/flileupload/'element={<FileUpload/>}></Route>
       
         
         </Routes>
    </BrowserRouter>
     
  )
}

export default App