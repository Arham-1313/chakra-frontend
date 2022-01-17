import * as React from 'react'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { save, saveAndAdd } from './utils'
import { useEffect } from 'react'
import useStyles from './ChakraComponent.module.css'

export function SaveButtonGroup (props) {
  const classes = useStyles()
  useEffect(() => {}, [props])
  return (
    <StyledButtonGroup className={classes.saveButtonGroup}>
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
        disabled={props.disableSaveAndAdd}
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
