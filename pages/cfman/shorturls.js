import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import LoadingComponent from '../../src/components/common/Loading'
import SidebarLayout from '../../layouts/SidebarLayout'
import ShorturlManagement from '../../src/components/Confman/shorturlsManagement'

export default function PageEditForm() {
  const router = useRouter()
  const loginStore = useSelector(state => state.login)
  const [errorFetching, setErrorFetching] = useState(false)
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

  return loginStore.loggedIn === true && loginStore.user.is_conf_admin === true ? (
    <SidebarLayout>
      <ShorturlManagement/>
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined || (loginStore.user && loginStore.user.is_conf_admin === false) ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
