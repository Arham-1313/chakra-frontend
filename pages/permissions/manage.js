import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import CircularProgress from '@material-ui/core/CircularProgress'
import React from 'react'
import Router from 'next/router'
import BasicLayout from '../../layouts/BasicLayout'
import PromiseAction from '../../redux/actions/Login/promiseAction'

export default function ManageManagePermission (props) {
  const loginStore = useSelector(state => state.login)
  const dispatch = useDispatch()

  const loginUser = () => {
    dispatch(PromiseAction(null))
  }

  useEffect(() => {
    loginUser()
  }, [])

  useEffect(() => {
    if (loginStore.loggedIn === false) {
      Router.push('/login')
    }
  }, [loginStore])

  return loginStore.loggedIn === true ? (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <BasicLayout> </BasicLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <div></div>
  )
}
