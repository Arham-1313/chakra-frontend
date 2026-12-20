import Login from '../src/components/Login'
import { useSelector, shallowEqual, useDispatch } from 'react-redux'
import React from 'react'
import Router from 'next/router'
import PromiseAction from '../redux/actions/Login/promiseAction'
import { takeLoginCode } from '../src/utils/loginState'

export default function Authenticate (props) {
  const { loggedIn } = useSelector(
    state => ({
      loggedIn: state.login.loggedIn
    }),
    shallowEqual
  )

  const loginUser = () => {
    const callback = takeLoginCode()
    if (callback) {
      dispatch(PromiseAction(callback.code, callback.state))
    } else {
      dispatch(PromiseAction(null))
    }
  }
  const dispatch = useDispatch()

  React.useEffect(() => {
    loginUser()
    // dispatch(PromiseAction())
  }, [])

  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/home')
    }
  }, [loggedIn])

  return <Login />
}
