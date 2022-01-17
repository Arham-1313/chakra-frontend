import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { StyledButton } from '../../../../../styles/button.module.css'
import useStyles from '../ChakraComponent.module.css'
import { TextEditField, FormHeader, ImageEditField } from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'

export function FacultyCardEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeImage = e => {
    const newData = data
    newData.children[0].src = e.target.value
    setData({ ...newData })
  }

  const onClickAddDesc = e => {
    const newData = data
    newData.children.push({
      label: 'Description',
      innerText: ''
    })
    newData.children.push({
      label: 'TextLink',
      innerText: 'READ MORE',
      link: '#'
    })
    setData({ ...newData })
  }
  const onClickRemoveDesc = e => {
    const newData = data
    newData.children.splice(2, 2)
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
        <FormHeader
          title='Faculty Card'
          description='Add faculty information in these cards'
        />
      </div>
      {data.children && (
        <>
          <ImageEditField
            fieldName='Image Select'
            src={data.children[0].src}
            pageId={props.pageId}
            onChange={onChangeImage}
          />
          <TextEditField
            onChange={e => {
              const newData = data
              newData.children[1].children[0].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Faculty Name'
            size='normal'
            rows={1}
            value={
              data.children[1].children[0].innerText
                ? data.children[1].children[0].innerText
                : ''
            }
            maxLength={80}
          />
          <TextEditField
            onChange={e => {
              const newData = data
              newData.children[1].children[1].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Designation'
            size='normal'
            rows={1}
            value={
              data.children[1].children[1].innerText
                ? data.children[1].children[1].innerText
                : ''
            }
            maxLength={80}
          />
          <TextEditField
            onChange={e => {
              const newData = data
              newData.children[1].children[3].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Email Address'
            size='normal'
            rows={1}
            value={
              data.children[1].children[3].innerText
                ? data.children[1].children[3].innerText
                : ''
            }
            maxLength={80}
          />
          <TextEditField
            onChange={e => {
              const newData = data
              newData.children[1].children[5].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Office Address'
            size='normal'
            rows={2}
            value={
              data.children[1].children[5].innerText
                ? data.children[1].children[5].innerText
                : ''
            }
            maxLength={80}
          />
          <TextEditField
            onChange={e => {
              const newData = data
              newData.children[1].children[7].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Phone Number'
            size='normal'
            rows={1}
            value={
              data.children[1].children[7].innerText
                ? data.children[1].children[7].innerText
                : ''
            }
            maxLength={12}
          />
          {data.children.length < 4 && (
            <StyledButton variant='outlined' onClick={onClickAddDesc}>
              Add Description and Link
            </StyledButton>
          )}
          {data.children.length === 4 && (
            <>
              <TextEditField
                onChange={e => {
                  const newData = data
                  newData.children[2].innerText = e.target.value
                  setData({ ...newData })
                }}
                fieldName='Description'
                size='normal'
                rows={3}
                value={
                  data.children[2].innerText ? data.children[2].innerText : ''
                }
                maxLength={500}
              />
              <TextEditField
                onChange={e => {
                  const newData = data
                  newData.children[3].link = e.target.value
                  setData({ ...newData })
                }}
                fieldName='Link'
                size='normal'
                rows={1}
                value={data.children[3].link ? data.children[3].link : ''}
              />
              <StyledButton variant='outlined' onClick={onClickRemoveDesc}>
                Remove Description and Link
              </StyledButton>
            </>
          )}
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
