import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from './ChakraComponent.module.css'

import { DropdownWithCaptionField, FormHeader } from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'

export const iconList = [
  { label: 'alumni', key: 'alumni', value: 'alumni' },
  { label: 'blue_arrow', key: 'blue_arrow', value: 'blue_arrow' },
  { label: 'bulls_eye', key: 'bulls_eye', value: 'bulls_eye' },
  { label: 'centres', key: 'centres', value: 'centres' },
  { label: 'contact', key: 'contact', value: 'contact' },
  { label: 'convo_hat', key: 'convo_hat', value: 'convo_hat' },
  { label: 'covid', key: 'covid', value: 'covid' },
  { label: 'departments', key: 'departments', value: 'departments' },
  { label: 'download', key: 'download', value: 'download' },
  { label: 'dropdown', key: 'dropdown', value: 'dropdown' },
  { label: 'email', key: 'email', value: 'email' },
  { label: 'filter_list', key: 'filter_list', value: 'filter_list' },
  { label: 'faculty', key: 'faculty', value: 'faculty' },
  { label: 'heart', key: 'heart', value: 'heart' },
  { label: 'hygiene', key: 'hygiene', value: 'hygiene' },
  { label: 'hospital', key: 'hospital', value: 'hospital' },
  { label: 'id_card', key: 'id_card', value: 'id_card' },
  { label: 'jigsaw', key: 'jigsaw', value: 'jigsaw' },
  { label: 'lecturer', key: 'lecturer', value: 'lecturer' },
  { label: 'ledger', key: 'ledger', value: 'ledger' },
  { label: 'location', key: 'location', value: 'location' },
  { label: 'microphone', key: 'microphone', value: 'microphone' },
  { label: 'phone', key: 'phone', value: 'phone' },
  { label: 'research', key: 'research', value: 'research' },
  { label: 'right_arrow', key: 'right_arrow', value: 'right_arrow' },
  { label: 'schools', key: 'schools', value: 'schools' },
  { label: 'search', key: 'search', value: 'search' },
  { label: 'share', key: 'share', value: 'share' },
  { label: 'students', key: 'students', value: 'students' },
  { label: 'up_arrow', key: 'up_arrow', value: 'up_arrow' },
  { label: 'visitors', key: 'visitors', value: 'visitors' },
  { label: 'wellness', key: 'wellness', value: 'wellness' }
]

export const bulletedIconList = [
  { label: 'blue_arrow', key: 'blue_arrow', value: 'blue_arrow' },
  { label: 'bulls_eye', key: 'bulls_eye', value: 'bulls_eye' },
  { label: 'contact', key: 'contact', value: 'contact' },
  { label: 'download', key: 'download', value: 'download' },
  { label: 'dropdown', key: 'dropdown', value: 'dropdown' },
  { label: 'email', key: 'email', value: 'email' },
  { label: 'heart', key: 'heart', value: 'heart' },
  { label: 'location', key: 'location', value: 'location' },
  { label: 'microphone', key: 'microphone', value: 'microphone' },
  { label: 'phone', key: 'phone', value: 'phone' },
  { label: 'right_arrow', key: 'right_arrow', value: 'right_arrow' },
  { label: 'search', key: 'search', value: 'search' },
  { label: 'share', key: 'share', value: 'share' },
  { label: 'up_arrow', key: 'up_arrow', value: 'up_arrow' }
]

export const iconSizeList = [
  { label: '0.5x', key: '16px', value: '16px' },
  { label: '1x', key: '32px', value: '32px' },
  { label: '2x', key: '64px', value: '64px' },
  { label: '4x', key: '128px', value: '128px' }
]

export function IconEditForm(props) {
  const [data, setData] = React.useState({})
  const editStore = useSelector(state => state.edit)
  const classes = useStyles()
  const dispatch = useDispatch()
  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='Icon' description='You can choose from our set of icons.' />
      </div>
      {data['data-icon'] && (
        <DropdownWithCaptionField
          name='data-icon'
          onChange={onChange}
          fieldName='Option select'
          menu={iconList}
          value={data['data-icon']}
        />
      )}
      {data['data-icon-size'] && (
        <DropdownWithCaptionField
          name='data-icon-size'
          onChange={onChange}
          fieldName='Select Icon Size'
          menu={iconSizeList}
          value={data['data-icon-size']}
        />
      )}
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}