import React from 'react'
import AuthCodeCreator from '../redux/actions/Login/authAction'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import PromiseAction from '../redux/actions/Login/promiseAction'
import LoadingComponent from '../src/components/common/Loading'
import { useRouter } from 'next/router'

export default function Loading(props) {
  const loggedIn = useSelector(state => state.login.loggedIn, shallowEqual)
  const Router = useRouter()
  const dispatch = useDispatch()

  React.useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search)
    const code = queryParams.get('code')
    dispatch(AuthCodeCreator)
    dispatch(PromiseAction(code))
  }, [dispatch])

  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/')
    }
  }, [loggedIn])

  return <LoadingComponent />
}
