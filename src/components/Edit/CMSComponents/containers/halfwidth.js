import * as React from 'react'
import useStyles from '../CMSComponent.module.css'
import { FormHeader, DropdownWithCaptionField } from '../editFormFields'
import ComponentPalette from '../ComponentPalette'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'
import { StyledTypographyLight } from '../../../../../styles/typography.module.css'
import { components } from '../config'

export function HalfWidthContainerEditForm (props) {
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
        name='first-background-color'
        onChange={e => {
          const newJson = data
          newJson['first-background-color'] = e.target.value
          setData({
            ...newJson
          })
        }}
        fieldName='First Background Color'
        menu={components.HalfWidthContainer.optional_fields['first-background']}
        value={
          data['first-background-color']
            ? data['first-background-color']
            : components.HalfWidthContainer.optional_fields[
                'first-background'
              ][0]
        }
      />

      <DropdownWithCaptionField
        name='second-background-color'
        onChange={e => {
          const newJson = data
          newJson['second-background-color'] = e.target.value
          setData({
            ...newJson
          })
        }}
        fieldName='Second Background Color'
        menu={
          components.HalfWidthContainer.optional_fields['second-background']
        }
        value={
          data['second-background-color']
            ? data['second-background-color']
            : components.HalfWidthContainer.optional_fields[
                'second-background'
              ][0]
        }
      />

      {data.children && data.children.length >= 2 && (
        <StyledTypographyLight>
          You can only put two componenets in Half Width Containers
        </StyledTypographyLight>
      )}
      {(data.children === undefined || data.children.length < 2) && (
        <ComponentPalette
          componentLabel='HalfWidthContainer'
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
