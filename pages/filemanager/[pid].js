import { useEffect, useRef, useState } from 'react'
import BasicLayout from '../../layouts/BasicLayout'

import CircularProgress from '@material-ui/core/CircularProgress'
import Router, { useRouter } from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import Bar from '../../src/components/Filemanager/bar'
import GridView from '../../src/components/Filemanager/grid-view'
import Progress from '../../src/components/Filemanager/progress'
import { Box, Divider } from '@material-ui/core'
import { getAllRootFilesRequest } from '../../redux/actions/file/fileActions'
import {
  getAllRootFoldersRequest,
  getFolder
} from '../../redux/actions/folder/folderActions'

export default function PageEditForm() {
  const ref = useRef(null)
  const [pid, setPid] = useState(null)
  const router = useRouter()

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
      dispatch(getFolder(pid))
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

  const handleReset = e => {
    if (e.target === ref.current) {
      dispatch(setActiveItems([]))
    }
  }

  useEffect(() => {
    if (!loggedIn) {
      Router.push('/login')
    }
  }, [loggedIn])

  return isLoading ? (
    <Box sx={{ display: 'flex' }}>
      <CircularProgress />
    </Box>
  ) : error &&
    Object.keys(error).length > 0 &&
    error.response.status === 403 ? (
    <Box basic padded textAlign='center'>
      You are not allowed to access this filemanager
    </Box>
  ) : Object.keys(folder).length === 0 && folders.length === 0 ? (
    <Box basic padded textAlign='center'>
      This url is Invalid. Please check your url again.
    </Box>
  ) : (
    <BasicLayout>
      <div className='bar-progress-parent'>
        <Bar />
        <Progress id={pid} />
        <Divider className='divider-margin' clearing />
      </div>

      <div className='view' ref={ref} onClick={handleReset}>
        <GridView />
      </div>
    </BasicLayout>
  )
}
