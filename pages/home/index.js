import { useEffect } from 'react'
import SidebarLayout from '../../layouts/SidebarLayout'
import { useRouter } from 'next/router'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import Home from '../../src/components/Home'
import LoadingComponent from '../../src/components/common/Loading'

export default function PageEditForm () {
  const router = useRouter()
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
    <SidebarLayout>
      <Home />
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
