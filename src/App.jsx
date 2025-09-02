import { useState } from 'react'
import Navbar  from './assets/Components/Navbar/Navbar.jsx';
import Hero  from './assets/Components/Hero/Hero.jsx';

function App() {
  const [menu,setMenu] = useState(false);
  return (
    <>
    <div className='h-[100vh] bg-[var(--primary)]'>
    <Navbar/>
    <Hero/>
    </div>
    </>
  )
}

export default App
