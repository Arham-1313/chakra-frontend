import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import { FormHeader, DropdownWithCaptionField } from '../editFormFields'
import ComponentPalette from '../ComponentPalette'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'
import { StyledTypographyLight } from '../../../../../styles/typography.module.css'
import { components } from '../config'

export function HalfWidthContainerEditForm(props) {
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
          title='Half Width Container'
          description='Basic Half Width container to put two components parallely in equal partitions'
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

export function FirstContainerEditForm(props) {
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
    {console.log('jk',data['vertical-alignment'])}
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='First Half Container'
          description='First Half container'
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
        fieldName='First Background Color'
        menu={components.FirstContainer.optional_fields['background']}
        value={
          data['background-color']
            ? data['background-color']
            : components.FirstContainer.optional_fields['background'][0]
        }
      />
      <DropdownWithCaptionField
        fieldName='Select Vertical Alignment'
        menu={components.FirstContainer.optional_fields['alignment']}
        name='vertical-alignment'
        onChange={e => {
          const newJson = data
          newJson['vertical-alignment'] = e.target.value
          setData({
            ...newJson
          })
        }}
        value={
          data['vertical-alignment']
            ? data['vertical-alignment']
            : components.FirstContainer.optional_fields['alignment'][1]
        }
      />

      <ComponentPalette
        componentLabel='FirstContainer'
        pageId={props.pageId}
        activeKeyword={data.activeKeyword}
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

export function SecondContainerEditForm(props) {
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
          title='Second Half Container'
          description='Second Half container'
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
        fieldName='First Background Color'
        menu={components.SecondContainer.optional_fields['background']}
        value={
          data['background-color']
            ? data['background-color']
            : components.SecondContainer.optional_fields['background'][0]
        }
      />
      <DropdownWithCaptionField
        fieldName='Select Vertical Alignment'
        menu={components.SecondContainer.optional_fields['alignment']}
        name='vertical-alignment'
        onChange={e => {
          const newJson = data
          newJson['vertical-alignment'] = e.target.value
          setData({
            ...newJson
          })
        }}
        value={
          data['vertical-alignment']
            ? data['vertical-alignment']
            : components.SecondContainer.optional_fields['alignment'][1]
        }
      />
      <ComponentPalette
        componentLabel='SecondContainer'
        pageId={props.pageId}
        activeKeyword={data.activeKeyword}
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
