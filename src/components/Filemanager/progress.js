import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getParentFolders,
  setParentFolders
} from '../../../redux/actions/folder/folderActions'
import { useNavigate, useParams } from 'react-router-dom'
import { Breadcrumbs, Link } from '@material-ui/core'
import { useRouter } from 'next/router'

const Progress = ({ id }) => {
  const router = useRouter()
  const dispatch = useDispatch()
  const isParentsPending = useSelector(state => state.folders.getParentsPending)
  const parents = useSelector(state => state.folders.parents)

  const handleClick = data => {
    if (data.id) {
      const url = `/filemanager/${data.id}/`
      router.push(url)
    }
  }
  useEffect(() => {
    if (id) {
      dispatch(getParentFolders(id))
    } else {
      dispatch(setParentFolders([]))
    }
  }, [dispatch, id])

  return (
    <div className='progress-parent'>
      <Breadcrumbs size='huge'>
        <Link
          onClick={() => {
            router.push('/filemanager/')
          }}
        >
          Filemanager
        </Link>

        {!isParentsPending &&
          parents &&
          parents.length &&
          parents.map((data, index) => (
            <Link key={index} onClick={() => handleClick(data)}>
              {data.folder_name}
            </Link>
          ))}
      </Breadcrumbs>
    </div>
  )
}

export default Progress
