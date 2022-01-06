import * as React from 'react'
import useStyles from '../CMSComponent.module.css'
import { FormHeader, DropdownWithCaptionField } from '../editFormFields'
import ComponentPalette from '../ComponentPalette'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'
import { StyledTypographyLight } from '../../../../../styles/typography.module.css'
import { components } from '../config'

export function EightyTwentyContainerEditForm (props) {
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
          title='Eighty Twenty Container'
          description='Basic Eighty Twenty container'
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
        menu={
          components.EightyTwentyContainer.optional_fields['first-background']
        }
        value={
          data['first-background-color']
            ? data['first-background-color']
            : components.EightyTwentyContainer.optional_fields[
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
          components.EightyTwentyContainer.optional_fields['second-background']
        }
        value={
          data['second-background-color']
            ? data['second-background-color']
            : components.EightyTwentyContainer.optional_fields[
                'second-background'
              ][0]
        }
      />

      {data.children && data.children.length >= 2 && (
        <StyledTypographyLight>
          You can only put two componenets in Sixty Forty Containers
        </StyledTypographyLight>
      )}
      {(data.children === undefined || data.children.length < 1) && (
        <ComponentPalette
          componentLabel='EightyTwentyContainer'
          pageId={props.pageId}
          activeKeyword='active_first'
        />
      )}
      {(data.children === undefined || data.children.length < 2) && (
        <ComponentPalette
          componentLabel='EightyTwentyContainer'
          pageId={props.pageId}
          activeKeyword='active_second'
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

export function TwentyEightyContainerEditForm (props) {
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
          title='Twenty Eighty Container'
          description='Basic Twenty Eighty container'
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
        menu={
          components.TwentyEightyContainer.optional_fields['first-background']
        }
        value={
          data['first-background-color']
            ? data['first-background-color']
            : components.TwentyEightyContainer.optional_fields[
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
          components.TwentyEightyContainer.optional_fields['second-background']
        }
        value={
          data['second-background-color']
            ? data['second-background-color']
            : components.TwentyEightyContainer.optional_fields[
                'second-background'
              ][0]
        }
      />

      {data.children && data.children.length >= 2 && (
        <StyledTypographyLight>
          You can only put two componenets in Forty Sixty Containers
        </StyledTypographyLight>
      )}
      {(data.children === undefined || data.children.length < 1) && (
        <ComponentPalette
          componentLabel='TwentyEightyContainer'
          pageId={props.pageId}
          activeKeyword='active_first'
        />
      )}
      {(data.children === undefined || data.children.length < 2) && (
        <ComponentPalette
          componentLabel='TwentyEightyContainer'
          pageId={props.pageId}
          activeKeyword='active_second'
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
