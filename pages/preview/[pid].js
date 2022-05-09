import ViewComp from '../../src/components/Preview'
import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import React from 'react'
import Router from 'next/router'
import BasicLayout from '../../layouts/BasicLayout'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import LoadingComponent from '../../src/components/common/Loading'

export default function Preview (props) {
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

  const [pageId, setPid] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const { pid } = router.query
    if (typeof pid !== 'undefined') {
      setPid(pid)
    }
  }, [router])

  useEffect(() => {}, [pageId])
  return loginStore.loggedIn === true ? (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <BasicLayout>
        {pageId && pageId !== undefined && <ViewComp pageId={pageId} />}
      </BasicLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
