import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import { FormHeader, TextEditField } from './editFormFields'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'

export function IframeEditForm (props) {
  const classes = useStyles()

  const [data, setData] = React.useState(props.data)
  const editStore = useSelector(state => state.edit)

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

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  const dispatch = useDispatch()
  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='FlexBox'
          description='Allows you to add things in a flexbox'
        />
      </div>
      <TextEditField
        fieldName='Iframe source'
        rows={2}
        size='large'
        onChange={onChange}
        name='src'
        value={data.src ? data.src : ''}
      />
      <TextEditField
        fieldName='Iframe Title'
        rows={2}
        size='large'
        onChange={onChange}
        name='title'
        value={data.title ? data.title : ''}
      />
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
