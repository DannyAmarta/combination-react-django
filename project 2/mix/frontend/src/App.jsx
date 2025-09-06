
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
import NewThemes from '../component/Themes/newThemes';
import CustomizePage from '../component/Themes/CustomizePage';
import EditThemes from '../component/Themes/editThemes';
import CurrentTheme from '../component/Themes/currentThemes';
import Profile from '../component/profile/Profile';
import ChatFull from '../component/chat/ChatFull';
import ThemeContext from './ThemeContext';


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
    // || myLocation.pathname === '/forum/' 
    ? 
      <Routes>
        <Route path='/' element={<LoginPage/>}></Route>
        <Route path='register/' element={<RegisterPage/>}></Route>
      </Routes>
      :
        <ThemeProvider theme={create_current}>
          <MyDrawer
          content={
            <ThemeContext.Provider value={create_current}>
            <Routes>
              <Route element={<ProtectedView/>}>
                <Route path='forum/' element={<ChatFull/>}></Route>
                <Route path='home/' element={<Test/>}></Route>
                <Route path='schedule/' element={<Calendar/>}></Route>
                <Route path='schedule/:id/' element={<DateInfo/>}></Route>
                <Route path="edit/:id/" element={<EditThemes/>}></Route>
                <Route path='customization/'
                element={
                  <>
                  <CustomizePage themes={option}/>
                  <CurrentTheme value={theme} options={option} handleChange={handleCurrent}/>
                  <NewThemes/>
                </>}
                >
                </Route>
                <Route path='settings/' element={<Profile/>}></Route>

              </Route>
            </Routes>
        </ThemeContext.Provider>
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
