import { createTheme } from '@mui/material/styles'
import React from 'react'

const lightThemes = createTheme({
    palette:{
        mode:"light",
        primary:{
            main:"#1a237e"
        },
        secondary:{
            main:"#7986cb"
        }
    }
})
export default lightThemes