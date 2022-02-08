import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import { FormHeader } from './editFormFields'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'

export function GalleryEditForm (props) {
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

  const dispatch = useDispatch()
  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Gallery'
          description='Allows you to add a gallery of Images. It can be used in a combination of tabs.'
        />
      </div>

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
