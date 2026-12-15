import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  TextField
} from '@material-ui/core'
import { StyledTypographyPewterBlue } from '../../../styles/typography.module.css'
import DeleteIcon from '../../../public/assets/icons/delete.svg'
import EditIcon from '../../../public/assets/icons/edit.svg'
import SaveIcon from '@material-ui/icons/Save'
import { useStyles } from './index.module.css'

export const MenuItemDraggable = ({
  item,
  index,
  editedNode,
  setEditedNode,
  handleSave,
  handleEdit,
  handleDelete,
  editItem,
  handleIsHidden,
  selectedNode
}) => {
  const classes = useStyles()

  return (
    <Box
      key={item.title}
      id={item.title}
      display='flex'
      flexDirection='row'
      justifyContent='space-between'
      style={{ marginBottom: '10px' }}
    >
      <Grid item xs={5}>
        {item.title === editItem &&
        (selectedNode.subNode !== '' && selectedNode.subNode !== undefined
          ? item.title !== selectedNode.subNode
          : item.title !== selectedNode.node) ? (
          <FormControl variant='outlined' style={{ width: '80%' }}>
            <TextField
              className={classes.editField}
              id='outlined-basic'
              variant='outlined'
              defaultValue={item.title}
              value={editedNode.title}
              onChange={e =>
                setEditedNode({ ...editedNode, title: e.target.value })
              }
            />
          </FormControl>
        ) : (
          <StyledTypographyPewterBlue>{item.title}</StyledTypographyPewterBlue>
        )}
      </Grid>
      <Grid item xs={5}>
        {item.title === editItem ? (
          <FormControl variant='outlined' style={{ width: '95%' }}>
            <TextField
              className={classes.editField}
              id='outlined-basic'
              variant='outlined'
              defaultValue={item.link}
              value={editedNode.link}
              onChange={e =>
                setEditedNode({ ...editedNode, link: e.target.value })
              }
            />
          </FormControl>
        ) : (
          <StyledTypographyPewterBlue>{item.link}</StyledTypographyPewterBlue>
        )}
      </Grid>

      <Grid item xs={1}>
        {item.title === editItem ? (
          <SaveIcon
            style={{ cursor: 'pointer' }}
            onClick={e => handleSave(index)}
          />
        ) : (
          <EditIcon
            style={{ cursor: 'pointer' }}
            onClick={() => handleEdit(item.title)}
          />
        )}
      </Grid>
      <Grid item xs={1}>
        {(selectedNode.subNode !== '' && selectedNode.subNode !== undefined
          ? item.title !== selectedNode.subNode
          : item.title !== selectedNode.node) && (
          <DeleteIcon
            style={{ cursor: 'pointer' }}
            onClick={() => handleDelete(item.title)}
          />
        )}
        {(selectedNode.isMainTabs || item.title === selectedNode.node) && (
          <FormControlLabel
            control={
              <Checkbox
                checked={item.hidden === 'True' ? true : false}
                onChange={handleIsHidden}
                name={item.title}
                color='primary'
              />
            }
            label='Hidden'
          />
        )}
      </Grid>
    </Box>
  )
}
