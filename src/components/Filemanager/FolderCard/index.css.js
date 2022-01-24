import { makeStyles } from '@material-ui/core/styles'

export const useStyles = makeStyles({
  folderCard: {
    width: '95px',
    marginLeft: '3rem',
    marginRight: '3rem',
    padding: '1em',
    height: 'max-content',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  folderIcon: {
    width: 'max-content',
    margin: 'auto'
  },
  folderName: {
    width: 'max-content',
    margin: 'auto'
  },
  folderActive: {
    display: 'block',
    width: 'max-content',
    marginRight: 'auto',
    marginLeft: 'auto',
    padding: '7px',
    boxSizing: 'content-box',
    backgroundColor: '#eaeaea',
    textAlign: 'center',
    position: 'relative'
  },
  folderInactive: {
    display: 'block',
    padding: '7px',
    boxSizing: 'content-box',
    width: 'max-content',
    marginRight: 'auto',
    marginLeft: 'auto',
    textAlign: 'center',
    position: 'relative'
  }
})
