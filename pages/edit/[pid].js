import { useState, useEffect } from 'react'
import BasicLayout from '../../layouts/BasicLayout'

import Edit from '../../src/components/Edit'
import { useRouter } from 'next/router'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import CircularProgress from '@material-ui/core/CircularProgress'
import PromiseAction from '../../redux/actions/Login/promiseAction'

export default function PageEditForm () {
  const [pageId, setPid] = useState(null)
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

  useEffect(() => {
    const { pid } = router.query
    if (typeof pid !== 'undefined') {
      setPid(pid)
    }
  }, [router])

  useEffect(() => {}, [pageId])
  return loginStore.loggedIn === true ? (
    <BasicLayout>
      {pageId && pageId !== undefined && <Edit pageId={pageId} />}
    </BasicLayout>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <div></div>
  )
}
