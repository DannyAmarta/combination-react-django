import { createTheme } from '@mui/material/styles'
import React from 'react'

const customThemes = ({mode ,primary, secondary}) =>{
    return createTheme({
       palette:{
           mode: mode,
           primary:{
               main: primary
           },
           secondary:{
               main: secondary
           }
       }
   })
} 
export default customThemes