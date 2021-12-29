import React from 'react'
import AuthCodeCreator from '../redux/actions/Login/authAction'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import PromiseAction from '../redux/actions/Login/promiseAction'
import Router from 'next/router'
import CircularProgress from '@material-ui/core/CircularProgress'

export default function Loading (props) {
  const { auth, loggedIn } = useSelector(
    state => ({
      auth: state.login.auth,
      loggedIn: state.login.loggedIn
    }),
    shallowEqual
  )

  const dispatch = useDispatch()

  React.useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search)
    const code = queryParams.get('code')
    dispatch(AuthCodeCreator)
    dispatch(PromiseAction(code))
  }, [])

  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/')
    }
  }, [loggedIn])

  return <CircularProgress />
}
