import * as React from 'react'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { save, saveAndAdd } from './utils'
import { useEffect } from 'react'

export function SaveButtonGroup (props) {
  useEffect(() => {}, [props])
  return (
    <StyledButtonGroup>
      <StyledButton
        variant='outlined'
        onClick={() => {
          save(
            props.dispatch,
            props.pageId,
            props.activeComponentId,
            props.data,
            props.pageJson
          )
        }}
      >
        Save Item
      </StyledButton>
      <StyledButton
        variant='contained'
        onClick={() => {
          saveAndAdd(
            props.dispatch,
            props.pageId,
            props.activeComponentId,
            props.data,
            props.pageJson
          )
        }}
      >
        Save and add new Item
      </StyledButton>
    </StyledButtonGroup>
  )
}
