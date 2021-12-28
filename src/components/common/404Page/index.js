import React, { useState } from 'react'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import useStyles from './index.css'
import Robot404 from '../../../../public/assets/icons/404Robot.svg'
import Navbar from '../Navbar/index'
import Footer from '../Footer/index'
import { useRouter } from 'next/router'

function Page404 () {
  const router = useRouter()
  const styles = useStyles()
  return (
    <Box display='flex' flexDirection='column' height='100vh'>
      <Navbar />
      <Box className={styles.container404}>
        <Box className={styles.content}>404: Content Not Found</Box>
        <Box className={styles.description}>
          Oops! This page does not exist!
        </Box>
        <Box className={styles.gobackbutton}>
          <Button
            className={styles.button}
            onClick={() => router.back()}
          >
            Go Back?
          </Button>
        </Box>
        <Box className={styles.robotimage}>
          <Robot404 />
        </Box>
      </Box>
      <Footer />
    </Box>
  )
}
export default Page404
