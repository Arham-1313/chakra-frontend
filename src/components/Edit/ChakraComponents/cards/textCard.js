import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'
import { TextEditField, FormHeader } from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'

export function TextCardEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeLeftTitle = e => {
    const newData = data
    newData.children[0].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeDesc = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeLink = e => {
    const newData = data
    newData.children[2][e.target.name] = e.target.value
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
          title='Text Card'
          description='Add Title, Description and Link card'
        />
      </div>
      {data.children && (
        <>
          <TextEditField
            name='leftTitle'
            onChange={onChangeLeftTitle}
            fieldName='Title'
            size='small'
            rows={1}
            value={data.children[0].innerText ? data.children[0].innerText : ''}
            maxLength={80}
          />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Description'
            size='small'
            rows={1}
            value={data.children[1].innerText ? data.children[1].innerText : ''}
            maxLength={200}
          />
          <TextEditField
            name='link'
            onChange={onChangeLink}
            fieldName='Link'
            size='small'
            rows={1}
            value={data.children[2].link ? data.children[2].link : ''}
          />
          <TextEditField
            name='innerText'
            onChange={onChangeLink}
            fieldName='Link Text'
            size='small'
            rows={1}
            value={data.children[2].innerText ? data.children[2].innerText : ''}
            maxLength={80}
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
