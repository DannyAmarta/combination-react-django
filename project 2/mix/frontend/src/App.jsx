
import LoginPage from '../component/auth/LoginPage';
import RegisterPage from '../component/auth/RegisterPage';
import MyDrawer from '../component/nav/Drawer';
import ProtectedView from '../component/nav/ProtectedView';
import './App.css'
import {Routes, Route, useLocation } from "react-router";
import Calendar from '../component/calendar/Calendar';
import Test from '../component/Test';
import DateInfo from '../component/calendar/DateInfo';
import { ThemeProvider } from '@mui/material/styles'
import { useEffect } from 'react';
import { useState } from 'react';
import lightThemes from '../component/Themes/lightThemes';
import customThemes from '../component/Themes/customThemes';
import darkThemes from '../component/Themes/darkThemes';
import AxiosInstance from '../component/AxiosInstance';
import EditThemes from '../component/Themes/editThemes';
import CurrentTheme from '../component/Themes/currentThemes';
import Profile from '../component/profile/Profile';
import ChatFull from '../component/chat/ChatFull';
import ResetRequest from '../component/auth/ResetRequest';
import PasswordReset from '../component/auth/PasswordReset';
import AppointmentListWithLocalizationProvider from '../component/dashboard/AppointmentList';
import ProfileEmail from '../component/dashboard/ProfileShowcase';
import CssBaseline from '@mui/material/CssBaseline';
import ChatGPT from '../component/ChatAI';


function App() {
  const myLocation = useLocation()

  const [base, setBase]= useState(lightThemes) //default
  const [switcher, setSwitcher] = useState(false)//switch
  const onHandleChange = () => {
    setSwitcher(!switcher)
  }
  const [theme , setTheme] = useState('')//costumize theme
  const handleCurrent = (event) => {
    setTheme(event.target.value);
  };
  const [current, setCurrent] = useState([])//get from backend, set now
  const [option, setOption] = useState([])//option for customizepage
  const create_current = current.theme_details?
  (switcher? darkThemes : customThemes({
    mode: current.theme_details.mode,
    primary: current.theme_details.primary_color,
    secondary: current.theme_details.secondary_color
  })): base === lightThemes? (switcher? darkThemes : lightThemes): base
 
  useEffect(()=>{
    AxiosInstance.get('activetheme/1/').then((res)=>{
      setCurrent(res.data)
      console.log('active', res.data)
    })
    AxiosInstance.get('themes/').then((res)=>{
      setOption(res.data)
      console.log('option', res.data)
    })
    AxiosInstance.get('verify-token/').then((res)=>{
      console.log('verif token', res.data)
    })
  },[])
  
  useEffect(()=>{
    setTheme(current.theme)
  },[current])

  return (
    <>
    {
    myLocation.pathname === '/' 
    || myLocation.pathname === '/register/' 
    || myLocation.pathname === '/reset-request/' 
    || myLocation.pathname.includes('/password-reset/') 
    ? 
      <Routes>
        <Route path='/' element={<LoginPage/>}></Route>
        <Route path='/register/' element={<RegisterPage/>}></Route>
        <Route path="/reset-request/" element={<ResetRequest/>}></Route>
        <Route path="/password-reset/:id" element={<PasswordReset/>}></Route>
      </Routes>
      :
        <ThemeProvider theme={create_current}>
          <CssBaseline />
          <MyDrawer
          content={
            <Routes>
              <Route element={<ProtectedView/>}>
                <Route path='/forum/' element={<ChatFull/>}></Route>
                <Route path='/home/' element={<AppointmentListWithLocalizationProvider/>}></Route>
                <Route path='/home/:peopleEmail/' element={<ProfileEmail/>}></Route>
                <Route path='/schedule/' element={<Calendar/>}></Route>
                <Route path='/schedule/:id/' element={<DateInfo/>}></Route>
                <Route path="/edit/:id/" element={<EditThemes/>}></Route>
                <Route path='/customization/'element={<CurrentTheme value={theme} options={option} handleChange={handleCurrent}/>}></Route>
                <Route path='/settings/' element={<Profile/>}></Route>
                <Route path='/chatAI/' element={<ChatGPT/>}></Route>
              </Route>
            </Routes>
       }
        value={switcher}
        onChange={onHandleChange}
        />
      </ThemeProvider>

    }
      
      
    </>
  )
}

export default App
