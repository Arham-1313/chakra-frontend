import SidebarLayout from '../../layouts/SidebarLayout'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import React from 'react'
import Router from 'next/router'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import GrantPermissionForm from '../../src/components/Permissions/grant'
import LoadingComponent from '../../src/components/common/Loading'

export default function Grant (props) {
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
      <SidebarLayout>
        <GrantPermissionForm/>
      </SidebarLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
