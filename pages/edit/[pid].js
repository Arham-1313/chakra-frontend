import { useState, useEffect } from 'react'
import BasicLayout from '../../layouts/BasicLayout'

import Edit from '../../src/components/Edit'
import { useRouter } from 'next/router'
import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import { getPageInfo } from '../../redux/actions/Common'
import Header from '../../src/components/common/Header'
import Component404 from '../../src/components/common/Component404'
import LoadingComponent from '../../src/components/common/Loading'

export default function PageEditForm() {
  const [pageId, setPid] = useState(null)
  const router = useRouter()
  const loginStore = useSelector(state => state.login)
  const [errorFetching, setErrorFetching] = useState(false)
  const pageInfo = useSelector(state => state.common.pageInfo)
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
  useEffect(() => {
    if (pageId !== null) {
      dispatch(
        getPageInfo(pageId, res => {
          if (res.status && res.status === 404) {
            setErrorFetching(true)
          }
        })
      )
    }
  }, [pageId, dispatch])

  return loginStore.loggedIn === true ? (
    <BasicLayout>
      {pageId && pageId !== undefined && !errorFetching ? (
        <>
          <Header pageId={pageId} />
          <Edit pageId={pageId} />
        </>
      ) : (
        <Component404 />
      )}
    </BasicLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
