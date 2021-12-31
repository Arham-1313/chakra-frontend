import * as React from 'react'
import useStyles from '../CMSComponent.module.css'
import { FormHeader } from '../editFormFields'
import ComponentPalette from '../ComponentPalette'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'
import { StyledTypographyLight } from '../../../../../styles/typography.module.css'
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
