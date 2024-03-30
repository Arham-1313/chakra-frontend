import { useEffect } from 'react'
import SidebarLayout from '../../layouts/SidebarLayout'
import { useRouter } from 'next/router'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import Home from '../../src/components/Home'
import LoadingComponent from '../../src/components/common/Loading'
import { setActiveNode, setNodeData, resetActiveNode } from '../../redux/actions/Home'

export default function HomePage() {
  const router = useRouter()
  const loginStore = useSelector(state => state.login)
  const dispatch = useDispatch()
  const folders = useSelector(state => state.home.rootNodes)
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
  }, [router, loginStore])

  return loginStore.loggedIn === true ? (
    <SidebarLayout>
      <Home pid = {router.query.pid}/>
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
