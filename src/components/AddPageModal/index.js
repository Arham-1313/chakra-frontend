import React, { useState } from 'react'
import TextField from '@mui/material/TextField'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import CloseIcon from '@mui/icons-material/Close'
import ButtonUnstyled from '@mui/base/ButtonUnstyled'
import Box from '@mui/material/Box'
import OutlinedInput from '@mui/material/OutlinedInput'
import Chip from '@mui/material/Chip'
import useStyles from './index.css'
import IconButton from '@mui/material/IconButton'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'

function AddPageModal () {
  const styles = useStyles()
  const [personName, setPersonName] = useState([])
  const [parentNode, setParentNode] = useState('')
  const [specialNode, setSpecialNode] = useState('')
  const [title, setTitle] = useState('')
  const [template, setTemplate] = useState('')
  const [open, setOpen] = useState(false)

  const options1 = [
    { id: 1, name: 'IITR HOME' },
    { id: 2, name: 'CSE DEPT' },
    { id: 3, name: 'ECE DEPT' },
    { id: 4, name: 'ARCH DEPT' },
    { id: 3, name: 'HOSPIATL' }
  ]

  const persons = [
    { id: 1, name: 'Oliver Hansen', role: 'Student' },
    { id: 2, name: 'Van Henry', role: 'Maintainer' },
    { id: 3, name: 'April Tucker', role: 'Maintainer' },
    { id: 4, name: 'Ralph Hubbard', role: 'Faculty' },
    { id: 5, name: 'Omar Alexander', role: 'Student' },
    { id: 6, name: 'Carlos Abbott', role: 'Student' },
    { id: 7, name: 'Miriam Wagner', role: 'Student' },
    { id: 8, name: 'Bradley Wilkerson', role: 'Student' },
    { id: 9, name: 'Virginia Andrews', role: 'Faculty' },
    { id: 10, name: 'Kelly Snyder', role: 'Maintainer' }
  ]

  const handleChangeParentNode = event => {
    setParentNode(event.target.value)
  }
  const handleChangeSpeciaLNode = event => {
    setSpecialNode(event.target.value)
  }
  const handleChangeTitle = event => {
    setTitle(event.target.value)
  }
  const handleChangeTemplate = event => {
    setTemplate(event.target.value)
  }
  const handleChangeAccess = event => {
    setPersonName(event.target.value)
  }
  const handleClose = event => {
    setOpen(false)
  }
  const handleSubmit = event => {
    //handle submit
  }
  const handleClickOpen = event => {
    setOpen(true)
  }

  return (
    <div>
      <Button variant='outlined' onClick={handleClickOpen}>
        Add new page
      </Button>
      <Dialog open={open} onClose={handleClose} fullScreen>
        <div className={styles.addpageContainer}>
          <Box className={styles.addpageForm} sx={{ display: 'flex' }}>
            <Box sx={{ display: 'flex' }} className={styles.headingClosebutton}>
              <div>
                <p className={styles.headingText}> Add new page:</p>
              </div>
              <div>
                <IconButton aria-label='delete' onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
              </div>
            </Box>
            <Box sx={{ display: 'flex' }} className={styles.formFields}>
              <Box
                sx={{ display: 'flex' }}
                className={styles.specialParentNode}
              >
                <FormControl className={styles.specialnode} size='small'>
                  <InputLabel
                    id='labelSpecialNode'
                    className={styles.selectfieldLabel}
                  >
                    Special Node
                  </InputLabel>
                  <Select
                    labelId='labelSpecialNode'
                    className={styles.selectfield}
                    value={specialNode}
                    label='Special Node'
                    size='small'
                    onChange={handleChangeSpeciaLNode}
                  >
                    {options1.map(node => (
                      <MenuItem key={node.name} value={node.name}>
                        {node.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl className={styles.parentnode} size='small'>
                  <InputLabel
                    id='labelParentNode'
                    className={styles.selectfieldLabel}
                  >
                    Parent Node
                  </InputLabel>
                  <Select
                    labelId='labelParentNode'
                    className={styles.selectfield}
                    value={parentNode}
                    onChange={handleChangeParentNode}
                    size='small'
                    label='Parent Node'
                  >
                    {options1.map(node => (
                      <MenuItem key={node.name} value={node.name}>
                        {node.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
              <FormControl className={styles.textfieldControl}>
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={styles.textfieldLabel}
                >
                  Page Title (File Name):
                </InputLabel>
                <TextField
                  className={styles.textfieldInput}
                  margin='dense'
                  size='small'
                  value={title}
                  onChange={handleChangeTitle}
                />
              </FormControl>
              <Box
                sx={{ display: 'flex', justifyContent: 'space-between' }}
                className={styles.templateAccess}
              >
                <FormControl className={styles.initialtemplate} size='small'>
                  <InputLabel
                    id='initialtemplate'
                    className={styles.selectfieldLabel}
                  >
                    Initial Template
                  </InputLabel>
                  <Select
                    labelId='initialtemplate'
                    className={styles.selectfield}
                    value={template}
                    label='Initial Template '
                    onChange={handleChangeTemplate}
                  >
                    {options1.map(node => (
                      <MenuItem key={node.name} value={node.id}>
                        {node.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl className={styles.accessfield} size='small'>
                  <InputLabel
                    id='grantaccessto'
                    className={styles.selectfieldLabel}
                  >
                    Grant Access To:
                  </InputLabel>
                  <Select
                    labelId='grantaccessto'
                    multiple
                    value={personName}
                    onChange={handleChangeAccess}
                    input={<OutlinedInput label='Grant Access To: ' />}
                    renderValue={selected => (
                      <Box
                        className={styles.boxformultiselect}
                        sx={{ display: 'flex', gap: 0.5 }}
                      >
                        {selected.map(value => (
                          <Chip
                            key={value}
                            label={value}
                            className={styles.selectedValues}
                          />
                        ))}
                      </Box>
                    )}
                    MenuProps={{
                      PaperProps: {
                        style: {
                          maxHeight: 48 * 4.5 + 8,
                          width: 250
                        }
                      }
                    }}
                  >
                    {persons.map(person => (
                      <MenuItem
                        key={person.id}
                        value={person.name + ', ' + person.role}
                      >
                        {person.name},{person.role}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <ButtonUnstyled
              className={styles.createButton}
              onClick={handleSubmit}
            >
              Create New Page
            </ButtonUnstyled>
          </Box>
        </div>
      </Dialog>
    </div>
  )
}
export default AddPageModal
