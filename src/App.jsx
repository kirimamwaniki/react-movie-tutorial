import { Routes, Route } from 'react-router-dom';
import './css/App.css'
import Home from './pages/home';
import Favorite from './pages/favorites';
import Navbar from './components/navbar';

function App() {
  const movieNumber = 2;

  return(
    <div>
      <Navbar />

      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/favorites' element={<Favorite/>}/>
        </Routes>
      </main>

    </div>
    
  ) 
}

export default App
