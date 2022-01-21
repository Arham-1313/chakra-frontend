import React, { useRef } from 'react'
import Bar from './bar'
import GridView from './grid-view'
import Progress from './progress'
import BasicLayout from '../../../layouts/BasicLayout'
import { useDispatch } from 'react-redux'
import { setActiveItems } from '../../../redux/actions/item/itemActions'
import { Divider } from '@material-ui/core'

const Filemanager = () => {
  const dispatch = useDispatch()
  const ref = useRef(null)

  const handleReset = e => {
    if (e.target === ref.current) {
      dispatch(setActiveItems([]))
    }
  }
  return (
    <BasicLayout>
      <div>
        <Bar />
        <Progress />
        <Divider />
      </div>

      <div ref={ref} onClick={handleReset}>
        <GridView />
      </div>
    </BasicLayout>
  )
}
export default Filemanager
