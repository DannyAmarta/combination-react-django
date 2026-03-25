import { createTheme } from '@mui/material/styles'
import React from 'react'

const darkThemes = createTheme({
    palette:{
        mode:"dark",
        primary:{
            main:"#1a237e"
        },
        secondary:{
            main:"#7986cb"
        }
    }
})
export default darkThemes