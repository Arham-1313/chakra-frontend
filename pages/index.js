import SidebarLayout from '../layouts/SidebarLayout'
import { Box } from '@material-ui/core'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import React from 'react'
import Router from 'next/router'
import LoadingComponent from '../src/components/common/Loading'

export default function Home(props) {
  const { auth, loggedIn, user } = useSelector(
    state => ({
      auth: state.login.auth,
      loggedIn: state.login.loggedIn,
    }),
    shallowEqual
  )

  const dispatch = useDispatch()

  const gotoLogin = () => {
    return auth === false && loggedIn === false
  }
  const fromAuthForLogin = () => {
    return auth === true && loggedIn === false
  }

  React.useEffect(() => {
    if (loggedIn === undefined) {
      Router.push('/login')
    }
  }, [])
  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/home')
    }
    if (gotoLogin()) {
      Router.push('/login')
    }
  }, [loggedIn])

  if (fromAuthForLogin()) {
    return <LoadingComponent />
  } else {
    return (
      <SidebarLayout>
        <Box style={{ background: '#f4f6f9', height: '100%' }}>Homepage</Box>
      </SidebarLayout>
    )
  }
}
