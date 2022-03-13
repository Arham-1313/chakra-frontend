import * as React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { FormGroup } from '@material-ui/core'
import useStyles from './ChakraComponent.module.css'
import { FormHeader, DropdownWithCaptionField } from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'
import { components } from './config'
import 'react-markdown-editor-lite/lib/index.css'
import MarkdownIt from 'markdown-it'
import Editor, { Plugins } from 'react-markdown-editor-lite'
import LineBreak from '../../../utils/plugin'
Editor.use(LineBreak)

const plugins = ['font-bold', 'font-italic', 'link', 'line-break']

export function DescriptionEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChange = ({ html, text }) => {
    setData({
      ...data,
      innerText: text
    })
  }

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()
  const mdParser = new MarkdownIt()
  return (
    <FormGroup>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='Description' description='To change a paragraph in descriptiob, currently you need to add a new description component. We are working on styling within the description.' />
      </div>
      <div data-color-mode='dark'></div>
      <Editor
        style={{ height: '250px' }}
        renderHTML={text => mdParser.render(text)}
        value={data.innerText}
        onChange={onChange}
        plugins={plugins}
      />
      <DropdownWithCaptionField
        name='label'
        onChange={e => {
          setData({
            ...data,
            alignment: e.target.value
          })
        }}
        fieldName='Alignment'
        menu={components.Description.optional_fields.alignment}
        value={
          data.alignment
            ? data.alignment
            : components.Description.optional_fields.alignment[0]
        }
      />
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </FormGroup>
  )
}
