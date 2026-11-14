import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { publishPage } from '../../redux/actions/Edit'
import { useToast } from './toastProvider'

const PUBLISH_SUCCESS = 200
const DRAFT_NOT_FOUND = 404

export const usePublishPage = pageId => {
  const dispatch = useDispatch()
  const { generateToast } = useToast()
  const [publishing, setPublishing] = useState(false)

  const showToast = status => {
    if (status === PUBLISH_SUCCESS) {
      generateToast('success', 'Published Page successfully')
    } else if (status === DRAFT_NOT_FOUND) {
      generateToast('warning', 'Please edit and save something to Publish the page')
    } else {
      generateToast('error', 'Publish Page failed')
    }
  }

  const publish = () => {
    setPublishing(true)
    dispatch(
      publishPage(pageId, status => {
        setPublishing(false)
        showToast(status)
      })
    )
  }

  return { publish, publishing }
}
