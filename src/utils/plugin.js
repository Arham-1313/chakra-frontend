import React from 'react'
import { PluginProps } from 'react-markdown-editor-lite'
import DragHandleIcon from '@material-ui/icons/DragHandle'

export default function LineBreak (props) {
  const handleClick = () => {
    props.editor.insertText(' \\')
  }

  return (
    <span
      className='button button-type-counter'
      title='Line Break'
      onClick={handleClick}
    >
      <DragHandleIcon />
    </span>
  )
}

LineBreak.align = 'left'
LineBreak.pluginName = 'line-break'
