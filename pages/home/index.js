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

  useEffect(() => {
    const pid = router.query.pid
    if (pid !== undefined) {
      dispatch(
        setActiveNode(pid, status => {
          if (status === 200) {
            dispatch(setNodeData(pid, () => {}))
          }
        })
      )
    }
    else {
      dispatch(resetActiveNode(() => {}))
    }
  }, [router, dispatch, folders])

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
