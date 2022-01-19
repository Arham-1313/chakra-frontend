import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

export const useGetIsRoot = () => {
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const [isRoot, setIsRoot] = useState(false)
  useEffect(() => {
    setIsRoot(Object.keys(currentFolder).length === 0)
  }, [currentFolder])
  return isRoot
}
