import * as React from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  Button
} from '@mui/material'
import DefaultImage from '../../../../public/assets/logo.svg'
import LogoutIcon from '@mui/icons-material/Logout'
import Image from 'next/image'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Divider from '@mui/material/Divider'
import useStyles from './navbar.module.css.js'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import LogoutApiAction from '../../../../redux/Login/actions/logoutApiAction'
import Router from 'next/router'

function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState(null)
  const open = Boolean(anchorEl)
  const { auth, loggedIn, user } = useSelector(state => ({
    user: state.login.user
  }), shallowEqual);
  const dispatch = useDispatch()
  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }
  const logout = () => {
    dispatch(LogoutApiAction())
    Router.push("/login");
  }

  const navStyles = useStyles()
  return (
    <AppBar position='static'>
      <Toolbar className={navStyles.navbar} variant='dense'>
        <Box className={navStyles.leftNavbar}>
          <Box className={navStyles.img}>
            <DefaultImage />
          </Box>
          <Box className={navStyles.title}>
            <Typography
              className={navStyles.titleFont}
              sx='typography'
              component='div'
            >
              CMS Generator
            </Typography>
          </Box>
        </Box>
        <Box className={navStyles.rightNavbar}>
          <Button className={navStyles.button} variant='contained'>
            <Typography
              className={navStyles.buttonText}
              sx='typography'
              component='div'
            >
              Explore UI Library
            </Typography>
          </Button>
          <Avatar className={navStyles.avatar} onClick={handleClick}></Avatar>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            className={navStyles.menu}
            onKeyDown={e => e.stopPropagation()}
            PaperProps={{
              style: {
                width: '17.5rem',
                height: '7.625rem',
                backgroundImage: 'url("../assets/dropdown.svg")',
                backgroundColor: 'none',
                boxShadow: 'none'
              }
            }}
          >
            <MenuItem
              disableRipple
              onClick={handleClose}
              className={navStyles.name}
            >
              {user}
            </MenuItem>
            <MenuItem
              disableRipple
              onClick={handleClose}
              className={navStyles.role}
            >
              Maintainer
            </MenuItem>
            <Divider className={navStyles.divider} />
            <MenuItem
              disableRipple
              onClick={logout}
              className={navStyles.logout}
            >
              <LogoutIcon className={navStyles.logoutIcon} />
              <Typography className={navStyles.logoutText}>Logout</Typography>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
