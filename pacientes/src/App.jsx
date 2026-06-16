import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from './pages/Home';
import Navbar from "./components/Navbar";
import Paciente from './pages/Pacientes';

function App() {
  
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/pacientes" element={<Paciente/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
