import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import useStyles from '../ChakraComponent.module.css'
import {
  TextEditField,
  LinkEditField,
  FormHeader,
  DropdownWithCaptionField
} from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'
import { iconList,iconSizeList } from '../icon'
import { components } from '../config'

export function CompleteInfoCardEditForm(props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeIcon = e => {
    const newData = data
    newData.children[0]['data-icon'] = e.target.value
    setData({ ...newData })
  }

  const onChangeIconSize = e => {
    const newData = data
    newData.children[0]['data-icon-size'] = e.target.value
    setData({ ...newData })
  }

  const onChangeHeading = e => {
    const newData = data
    newData.children[1].children[1].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeDesc = e => {
    const newData = data
    newData.children[2].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeLink = e => {
    const newData = data
    newData.children[1].children[0][e.target.name] = e.target.value
    setData({ ...newData })
  }

  const onChangeAlignment = e => {
    const newData = data
    newData.children[2].alignment = e.target.value
    setData({ ...newData })
  }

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

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='Complete Info Card' description='This is a desc' />
      </div>
      {data.children && (
        <>
          {data.children[0]['data-icon'] && (
            <DropdownWithCaptionField
              fieldName='Select Icon'
              menu={iconList}
              name='label'
              label='Label'
              onChange={onChangeIcon}
              value={data.children[0]['data-icon']}
            />
          )}
          {data.children[0]['data-icon-size'] && (
            <DropdownWithCaptionField
              fieldName='Select Icon Size'
              menu={iconSizeList}
              name='label'
              label='Label'
              onChange={onChangeIconSize}
              value={data.children[0]['data-icon-size']}
            />
          )}
          <LinkEditField
            innerText={data.children[1].children[0].innerText}
            link={data.children[1].children[0].link}
            onChange={onChangeLink}
          />
          <TextEditField
            name='heading'
            onChange={onChangeHeading}
            fieldName='Heading'
            size='normal'
            rows={2}
            value={
              data.children[1].children[1].innerText
                ? data.children[1].children[1].innerText
                : ''
            }
            maxLength={40}
          />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Description'
            size='large'
            rows={3}
            value={data.children[2].innerText ? data.children[2].innerText : ''}
            maxLength={200}
          />
          <DropdownWithCaptionField
            name='label'
            onChange={onChangeAlignment}
            fieldName='Alignment'
            menu={components.Description.optional_fields.alignment}
            value={
              data.children[2].alignment
                ? data.alignment
                : components.Description.optional_fields.alignment[3]
            }
          />
        </>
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