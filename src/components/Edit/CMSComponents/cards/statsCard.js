import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { Typography } from '@mui/material'
import useStyles from '../CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../../styles/typography.module.css'
import { TextEditField, DropdownWithCaptionField } from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'
import { iconList } from '../icon'

export function StatsCardEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeIcon = e => {
    const newData = data
    newData.children[0]['data-icon'] = e.target.value
    setData({ ...newData })
  }

  const onChangeHeading = e => {
    const newData = data
    newData.children[1].children[0].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeDesc = e => {
    const newData = data
    newData.children[1].children[1].innerText = e.target.value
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
        <div>
          <Typography
            variant='subtitle1'
            sx={typographyDark}
            style={{ display: 'block' }}
          >
            Stats Card:
          </Typography>
          <Typography
            variant='subtitle2'
            sx={typographyLight}
            style={{ display: 'block' }}
          >
            Allows you to insert stats with details
          </Typography>
        </div>
      </div>
      {data.children && (
        <>
          {iconList.length !== 0 && (
            <DropdownWithCaptionField
              name='data-icon'
              fieldName='Icon select'
              menu={iconList}
              onChange={onChangeIcon}
              value={data.children[0]['data-icon']}
            />
          )}
          <TextEditField
            name='heading'
            onChange={onChangeHeading}
            fieldName='Title'
            size='small'
            rows={1}
            value={
              data.children[1].children[0].innerText
                ? data.children[1].children[0].innerText
                : ''
            }
          />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Sub-heading'
            size='small'
            rows={1}
            value={
              data.children[1].children[1].innerText
                ? data.children[1].children[1].innerText
                : ''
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
