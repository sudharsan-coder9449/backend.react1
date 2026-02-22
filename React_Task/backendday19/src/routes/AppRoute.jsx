import { Route, Routes } from 'react-router-dom'
import Register from '../components/Register'
import Login from '../components/Login'
import DashBoard from '../components/DashBoard'
import ContentNav from '../components/ContentNav'
import Navbar from '../components/Navbar'
// import { toast } from 'react-toastify/unstyled'

const AppRoute = () => {
  return (

  <>
   
   
    <Routes>
      <Route path='/' element={<Register/>}  />
      <Route path='/login' element={<Login/>}  />
      <Route element={<ContentNav/>}>
      <Route path='/dashboard' element={<DashBoard/>}  />         
      </Route>
      

    </Routes>
  </>
  )
}

export default AppRoute

