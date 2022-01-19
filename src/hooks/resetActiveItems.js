import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

export const useResetActiveItems = () => {
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const [isRoot, setIsRoot] = useState(false)
  const dispatch = useDispatch()
  return isRoot
}
