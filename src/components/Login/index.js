import React from 'react'
import Button from '@material-ui/core/Button'
import { CLIENT_ID, REDIRECT_URI } from '../../utils/auth_cred'
import ManOnStandIcon from '../../../public/assets/ManOnStand.svg'
import ImgIcon from '../../../public/assets/imgLogo.svg'
import useStyles from './index.module.css'
import Typography from '@material-ui/core/Typography'
import Footer from '../../components/common/Footer'
import Navbar from '../../components/common/Navbar'

function Login () {
  const classes = useStyles()
  const redirect = () => {
    window.location.href = `https://stage.channeli.in/oauth/authorise?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}`
  }
  return (
    <div>
      <Navbar />
      <div className={classes.loginContainer}>
        <ManOnStandIcon />
        <div className={classes.loginButtonContainer}>
          <Typography
            variant='h6'
            component='div'
            className={classes.loginButtonContainerHeading}
          >
            Welcome To Chakra!
          </Typography>

          <Button
            onClick={redirect}
            variant='contained'
            startIcon={<ImgIcon />}
            disableElevation
            className={classes.loginButton}
          >
            Login with Channel-i
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Login
