
import { useDispatch } from 'react-redux'
import './App.css'
import DeletePopup from './component/DeletePopup'
import Employee from './component/Employee'
import EmployeePopup from './component/EmployeePopup'
import Footer from './component/Footer'
import Navbar from './component/Navbar'
import { useEffect } from 'react'
import { getEmployees } from './store/features/employee.thunk'

function App() {
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(getEmployees())
  },[])

  return (
    <div className='flex flex-col w-full min-h-screen'>
      <EmployeePopup/>
      <DeletePopup/>
      <Navbar/>
      <div className='flex-1 py-11'>
        <Employee/>
      </div>
      <Footer/>
    </div>
  )
}

export default App
