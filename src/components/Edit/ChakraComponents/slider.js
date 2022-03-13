import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import { FormHeader } from './editFormFields'
import ComponentPalette from './ComponentPalette'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'
import { StyledTypographyLight } from '../../../../styles/typography.module.css'
export function SliderEditForm (props) {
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
          title='Slider'
          description='Allows you to add multiple cards in a slider. There is no default size of images here.'
        />
      </div>
      {data.children && data.children.length > 0 && (
        <StyledTypographyLight>
          To add another {data.children[0].label} use Save and Add another Item
          in a child card
        </StyledTypographyLight>
      )}
      {(data.children === undefined || data.children.length === 0) && (
        <ComponentPalette componentLabel='Slider' pageId={props.pageId} />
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
