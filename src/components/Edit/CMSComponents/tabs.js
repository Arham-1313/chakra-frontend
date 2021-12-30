import * as React from 'react'
import { FormControl } from '@material-ui/core'
import useStyles from './CMSComponent.module.css'
import {
  TextEditField,
  DropdownField,
  DropdownWithCaptionField,
  FormHeader
} from './editFormFields'
import ComponentPalette from './ComponentPalette'
export function TabEditForm (props) {
  const classes = useStyles()
  React.useEffect(() => {}, [props])
  const menu = [
    { value: '10', key: 'First Item', label: 'Label 1' },
    { value: '20', key: 'Second Item', label: 'Label 2' },
    { value: '30', key: 'Third Item', label: 'Label 3' },
    { value: '40', key: 'Fourth Item', label: 'Label 4' }
  ]

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Tabs'
          description='Allows you to divide similar content into different factions'
        />
        <FormControl>
          <DropdownField
            menu={menu}
            label='Type'
            size='small'
            className={classes.typeSelect}
            fullWidth
          />
        </FormControl>
      </div>
      <TextEditField fieldName='Tab title' size='small' rows={1} />
      <TextEditField fieldName='Tab title' size='large' rows={2} />
      <ComponentPalette pageId={props.pageId} />
      <DropdownWithCaptionField fieldName='Option select' menu={menu} />
    </>
  )
}
