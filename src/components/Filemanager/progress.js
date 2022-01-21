import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getParentFolders,
  setParentFolders
} from '../../../redux/actions/folder/folderActions'
import { Box, Breadcrumbs } from '@material-ui/core'
import NavigateNextIcon from '@material-ui/icons/NavigateNext'
import { useRouter } from 'next/router'
import Link from 'next/link'

const Progress = () => {
  const router = useRouter()
  const [id, setId] = useState(null)
  const dispatch = useDispatch()
  const isParentsPending = useSelector(state => state.folders.getParentsPending)
  const parents = useSelector(state => state.folders.parents)

  useEffect(() => {
    const x = router.query
    const y = x.pid
    if (typeof y !== 'undefined') {
      setId(y)
    }
  }, [router])

  useEffect(() => {
    if (id) {
      dispatch(getParentFolders(id))
    } else {
      dispatch(setParentFolders([]))
    }
  }, [dispatch, id])

  return (
    <Box padding={1}>
      <Breadcrumbs
        size='huge'
        separator={<NavigateNextIcon fontSize='small' />}
      >
        <Link color='inherit' href='/filemanager/'>
          Filemanager
        </Link>

        {!isParentsPending &&
          parents &&
          parents.length &&
          parents.map((data, index) => (
            <Link href={`/filemanager/${data.id}/`} color='inherit' key={index}>
              {data.folder_name}
            </Link>
          ))}
      </Breadcrumbs>
    </Box>
  )
}

export default Progress
