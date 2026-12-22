import { useEffect } from 'react'
import Router from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'

export default function useRequireLogin () {
  const dispatch = useDispatch()
  const loginStore = useSelector(state => state.login)

  useEffect(() => {
    dispatch(PromiseAction(null))
  }, [dispatch])

  useEffect(() => {
    if (loginStore.loggedIn === false) {
      Router.push('/login')
    }
  }, [loginStore])

  return loginStore
}
