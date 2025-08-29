
import LoginPage from '../component/auth/LoginPage';
import RegisterPage from '../component/auth/RegisterPage';
import MyDrawer from '../component/Drawer';
import Test from '../component/nav/test';
import './App.css'
import {Routes, Route } from "react-router";
function App() {
  return (
    <>
      {/* <MyDrawer content={
        <Routes>
          <Route path='/' element={<Test/>}></Route>
        </Routes>
      }/> */}
      <RegisterPage></RegisterPage>
      {/* <LoginPage></LoginPage> */}
    </>
  )
}

export default App
