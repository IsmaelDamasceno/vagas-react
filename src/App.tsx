import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Page404 from './pages/Page404'
import VagaDetalhe from './components/VagaDetalhe'

export default function App() {
  return (
    <Routes>
      <Route path='*' element={<Page404/>} />
      <Route path='/' element={<Login/>} />
      <Route path='/home' element={<Home/>} />
      <Route path='/vaga/:id' element={<VagaDetalhe/>} />
    </Routes>
  )
}
