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
import LineBreak from '../../../utils/plugins/linebreak'
// eslint-disable-next-line react-hooks/rules-of-hooks -- MdEditor.use registers a plugin; it is not a React hook
Editor.use(LineBreak)

const mdParser = new MarkdownIt()
const plugins = ['font-bold', 'font-italic', 'link', 'line-break']

export function DescriptionEditForm(props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)
  const engPageJson = useSelector(state => state.edit.engPageJson)
  const pageInfo = useSelector(state => state.common.pageInfo)
  const dispatch = useDispatch()

  const onChange = ({ html, text }) => {
    setData({
      ...data,
      innerText: text
    })
  }

  var findObjectByID = function (obj) {
    if (!obj || typeof obj === 'string') {
      return null
    }
    if (obj['id'] === editStore.activeComponentId) {
      return obj
    }

    for (var i in obj) {
      if (obj.hasOwnProperty(i)) {
        var found = findObjectByID(obj[i])
        if (found) {
          return found
        }
      }
    }
    return null
  }

  const isPageHindi = () => {
    if (pageInfo != null) return pageInfo.parents.includes('/Hindi')
    return false
  }

  const renderPreview = (text) => {
    // Renders the editor's HTML preview, falling back to the English description on Hindi pages.
    if (isPageHindi()) {
      const descObj = findObjectByID(engPageJson)
      if (descObj !== null) {
        return mdParser.render(descObj['innerText'])
      }
      return ''
    }
    else{
      return mdParser.render(text)
    }
  }

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  return (
    <FormGroup>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Description'
          description='To change a paragraph in description, currently you need to add a new description component.'
        />
      </div>
      <div data-color-mode='dark'></div>
      <Editor
        style={{ height: '250px' }}
        renderHTML={renderPreview}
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
