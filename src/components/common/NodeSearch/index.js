import { FormControl, TextField } from '@material-ui/core'
import { Autocomplete } from '@material-ui/lab'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getAllNodes } from '../../../../redux/actions/Home'
import useStyles from './index.css'

const NodeSearch = ({ setSelectedNode }) => {
  const [nodes, setNodes] = useState([])
  const dispatch = useDispatch()
  const styles = useStyles()

  useEffect(() => {
    dispatch(
      getAllNodes(res => {
        if (res.status === 200) setNodes(res.data)
        else {
          console.log(res)
        }
      })
    )
  }, [dispatch])

  const handleChangeParentNode = (event, value) => {
    if (value && value.id) {
      setSelectedNode(value.id)
    } else {
      setSelectedNode('')
    }
  }
  return (
    <FormControl
        className={styles.textfieldControl}
      size='medium'
      variant='outlined'
      required
    >
      {nodes && nodes.length > 0 && (
        <Autocomplete
            className={styles.textfieldInput}
          options={nodes}
          getOptionLabel={option => option.path}
          renderInput={params => (
            <TextField
                className={styles.textfieldInput}
              margin='dense'
              size='medium'
              {...params}
              label='Folder'
              variant='outlined'
            />
          )}
          onChange={handleChangeParentNode}
        />
      )}
    </FormControl>
  )
}

export default NodeSearch
