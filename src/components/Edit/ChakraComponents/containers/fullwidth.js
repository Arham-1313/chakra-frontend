import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import { FormHeader, DropdownWithCaptionField } from '../editFormFields'
import ComponentPalette from '../ComponentPalette'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'
import { components } from '../config'

export function FullWidthContainerEditForm(props) {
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
          title='Full Width Container'
          description='Basic Full Width container'
        />
      </div>
      <DropdownWithCaptionField
        name='background-color'
        onChange={e => {
          const newJson = data
          newJson['background-color'] = e.target.value
          setData({
            ...newJson
          })
        }}
        fieldName='Background Color'
        menu={components.FullWidthContainer.optional_fields.background}
        value={
          data['background-color']
            ? data['background-color']
            : components.FullWidthContainer.optional_fields.background[0]
        }
      />
      {!(
        props.data.label === 'FullWidthContainer' &&
        props.data['children'] !== undefined &&
        props.data.children.length > 0 &&
        props.data.children[0].label === 'TitleBox'
      ) && (
        <ComponentPalette
          componentLabel='FullWidthContainer'
          pageId={props.pageId}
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
