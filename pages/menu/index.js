import { useEffect } from 'react'
import SidebarLayout from '../../layouts/SidebarLayout'
import { useRouter } from 'next/router'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import CircularProgress from '@material-ui/core/CircularProgress'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import MenuEditor from '../../src/components/MenuEditor'

export default function Menu () {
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
      <MenuEditor />
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <div></div>
  )
}
