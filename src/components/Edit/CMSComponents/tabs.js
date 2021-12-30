import * as React from 'react'
import useStyles from './CMSComponent.module.css'
import { TextEditField, FormHeader } from './editFormFields'
import ComponentPalette from './ComponentPalette'
import { addChildComponentJSON } from './utils'
import { useSelector, useDispatch } from 'react-redux'
import { setPageJson } from '../../../../redux/actions/Edit'

export function TabEditForm (props) {
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const dispatch = useDispatch()
  React.useEffect(() => {}, [props])

  const addComponent = entry => {
    const newJson = addChildComponentJSON(
      props.data.children[0].id,
      entry[1].dummy_json,
      editStore.pageJson
    )
    dispatch(
      setPageJson(props.pageId, newJson, status => {
        if (status !== 200) {
          console.log('Error setting page JSON')
        }
      })
    )
  }

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Tabs'
          description='Allows you to divide similar content into different factions'
        />
      </div>
      <TextEditField fieldName='Tab title' size='small' rows={1} />
      <ComponentPalette pageId={props.pageId} addComponent={addComponent} />
    </>
  )
}
