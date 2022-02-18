import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from './ChakraComponent.module.css'
import {
  TextEditField,
  FormHeader,
  DropdownWithCaptionField
} from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'
import { components } from './config'

export function TitleBarEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeLeftTitle = e => {
    const newData = data
    newData.children[0].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeLink = e => {
    const newData = data
    newData.children[1][e.target.name] = e.target.value
    setData({ ...newData })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Title Bar'
          description='Add Title to your component'
        />
      </div>
      {data.children && (
        <>
          <TextEditField
            name='leftTitle'
            onChange={onChangeLeftTitle}
            fieldName='Left Title'
            size='small'
            rows={1}
            maxLength={80}
            value={data.children[0].innerText ? data.children[0].innerText : ''}
          />
          <DropdownWithCaptionField
            fieldName='Select the type of Title'
            label='Title type'
            name='label'
            menu={components.TitleBar.optional_fields.title_type}
            onChange = {(e) => {
              const newData = data
              newData.children[0].type = e.target.value
              setData({ ...newData })
            }}
            value={
              data.children[0] ? data.children[0].type: components.TitleBar.optional_fields.title_type[0].value
            }
          />
          <TextEditField
            name='link'
            onChange={onChangeLink}
            fieldName='Button Link'
            size='small'
            rows={1}
            value={data.children[1].link ? data.children[1].link : ''}
          />
          <TextEditField
            name='innerText'
            onChange={onChangeLink}
            fieldName='Button Text'
            size='small'
            rows={1}
            value={data.children[1].innerText ? data.children[1].innerText : ''}
            maxLength={40}
          />
        </>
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
