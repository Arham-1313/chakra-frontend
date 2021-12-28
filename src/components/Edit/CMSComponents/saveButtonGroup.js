import * as React from 'react'
import { button, buttonGroup } from '../../../../styles/button.module.css'
import { Box, Button } from '@mui/material'
import { save, saveAndAdd } from './utils'
import { useEffect } from 'react'

export function SaveButtonGroup (props) {
  useEffect(() => {
    console.log(props)
  }, [props])
  return (
    <Box sx={buttonGroup}>
      <Button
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
        sx={button}
      >
        Save Item
      </Button>
      <Button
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
        sx={button}
      >
        Save and add new Item
      </Button>
    </Box>
  )
}
