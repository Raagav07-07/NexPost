
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import Login from './Login.tsx';
import Home from './Home.tsx';
import SchedulePost from './SchedulePost.tsx';
import {Routes,Route} from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute';
import AuthRedirect from './AuthRedirect.tsx';
function App() {
  return (
<>  
  
  <Routes>   
     <Route path="/login" element={ <Login/>}/>
     <Route path="/home" element={<div></div>}/>
      <Route path="/schedule" element={ <ProtectedRoute><SchedulePost/></ProtectedRoute>}/>
     <Route path="/" element={<Home/>}/>   
     <Route path="/auth/redirect" element={<AuthRedirect/>}/> 
  </Routes>

</>
  )
}
export default App
