import { useEffect } from 'react'

import Router from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'

import { Box } from '@material-ui/core'
import { getAllRootFilesRequest } from '../../redux/actions/Filemanager/File/fileActions'
import { getAllRootFoldersRequest } from '../../redux/actions/Filemanager/Folder/folderActions'
import Filemanager from '../../src/components/Filemanager/Filemanager'
import { useToast } from '../../src/hooks/toastProvider'
import LoadingComponent from '../../src/components/common/Loading'

export default function FilemanagerRootView () {
  const loggedIn = useSelector(state => state.login)
  const { generateToast } = useToast()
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

  const isLoading =
    getFilePending ||
    getFilesPending ||
    getFolderPending ||
    getFoldersPending ||
    Object.keys(folder) === 0

  useEffect(() => {
    dispatch(PromiseAction(null))
    dispatch(getAllRootFilesRequest())
    dispatch(
      getAllRootFoldersRequest(status => {
        status === 'error' &&
          generateToast('error', 'Error occurred in fetching root folders')
      })
    )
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
    <Box textAlign='center'>
      This url is Invalid. Please check your url again.
    </Box>
  ) : (
    <Filemanager />
  )
}
