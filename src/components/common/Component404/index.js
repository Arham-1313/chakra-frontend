import React from 'react'
import Button from '@material-ui/core/Button'
import Box from '@material-ui/core/Box'
import useStyles from './index.css'
import Robot404 from '../../../../public/assets/icons/404Robot.svg'
import { useRouter } from 'next/router'

function Component404 () {
  const router = useRouter()
  const styles = useStyles()
  return (
    <Box className={styles.container404}>
      <Box className={styles.content}>404: Content Not Found</Box>
      <Box className={styles.description}>Oops! This page does not exist!</Box>
      <Box className={styles.gobackbutton}>
        <Button className={styles.button} onClick={() => router.back()}>
          Go Back?
        </Button>
      </Box>
      <Box className={styles.robotimage}>
        <Robot404 />
      </Box>
    </Box>
  )
}
export default Component404
