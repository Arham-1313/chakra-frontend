import { useEffect, useState } from 'react'

import Router, { useRouter } from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import { Box } from '@material-ui/core'
import { getFolder } from '../../redux/actions/Filemanager/Folder/folderActions'
import Filemanager from '../../src/components/Filemanager/Filemanager'
import { useToast } from '../../src/hooks/toastProvider'
import BasicLayout from '../../layouts/BasicLayout'
import Component404 from '../../src/components/common/Component404'
import LoadingComponent from '../../src/components/common/Loading'

export default function FilemanagerView () {
  const [pid, setPid] = useState(null)
  const router = useRouter()
  const { generateToast } = useToast()

  const loggedIn = useSelector(state => state.login)
  const dispatch = useDispatch()
  const folder = useSelector(state => state.folders.selectedFolder)
  const folders = useSelector(state => state.folders.Folders)
  const getFolderPending = useSelector(state => state.folders.getFolderPending)
  const getFoldersPending = useSelector(
    state => state.folders.getFoldersPending
  )
  const getFilePending = useSelector(state => state.files.getFilePending)
  const getFilesPending = useSelector(state => state.files.getFilesPending)
  const error = useSelector(state => state.folders.error)

  useEffect(() => {
    const x = router.query
    const y = x.pid
    if (typeof y !== 'undefined') {
      setPid(y)
    }
  }, [router])

  useEffect(() => {
    if (pid !== null) {
      dispatch(
        getFolder(pid, status => {
          status === 'error' &&
            generateToast('error', 'Error occurred in fetching requested folder')
        })
      )
    }
  }, [pid, dispatch])

  const isLoading =
    getFilePending ||
    getFilesPending ||
    getFolderPending ||
    getFoldersPending ||
    Object.keys(folder) === 0

  useEffect(() => {
    dispatch(PromiseAction(null))
  }, [])

  useEffect(() => {
    if (!loggedIn) {
      Router.push('/login')
    }
  }, [loggedIn])

  return isLoading ? (
    <Box sx={{ display: 'flex' }}>
      <LoadingComponent />
    </Box>
  ) : error &&
    Object.keys(error).length > 0 &&
    error.response.status === 403 ? (
    <Box textAlign='center'>You are not allowed to access this filemanager</Box>
  ) : Object.keys(folder).length === 0 && folders.length === 0 ? (
    <BasicLayout>
      <Component404 />
    </BasicLayout>
  ) : (
    <Filemanager />
  )
}
