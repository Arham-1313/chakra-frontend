import * as React from 'react'
import { useEffect } from 'react'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import { TreeView, TreeItem } from '@material-ui/lab'
import { Box, SvgIcon, Typography, Divider } from '@mui/material'
import { alpha, withStyles } from '@material-ui/core/styles'
// import ExpandIcon from '../../../../public/assets/icons/tree-icons/open.svg'
// import CollapseIcon from '../../../../public/assets/icons/tree-icons/close.svg'
// import EndIcon from '../../../../public/assets/icons/tree-icons/end.svg'
import AddSection from '../AddSection'
import { typographyDark } from '../../../../styles/typography.module.css'
import { colors } from '../../../../styles/colors.module.css'
import { setActiveComponentId } from '../../../../redux/actions/Edit'

// TO DO: Add styling and redux
function MinusSquare (props) {
  return (
    <SvgIcon fontSize='inherit' style={{ width: 14, height: 14 }} {...props}>
      <path d='M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 11.023h-11.826q-.375 0-.669.281t-.294.682v0q0 .401.294 .682t.669.281h11.826q.375 0 .669-.281t.294-.682v0q0-.401-.294-.682t-.669-.281z' />
    </SvgIcon>
  )
}

function PlusSquare (props) {
  return (
    <SvgIcon fontSize='inherit' style={{ width: 14, height: 14 }} {...props}>
      <path d='M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 12.977h-4.923v4.896q0 .401-.281.682t-.682.281v0q-.375 0-.669-.281t-.294-.682v-4.896h-4.923q-.401 0-.682-.294t-.281-.669v0q0-.401.281-.682t.682-.281h4.923v-4.896q0-.401.294-.682t.669-.281v0q.401 0 .682.281t.281.682v4.896h4.923q.401 0 .682.281t.281.682v0q0 .375-.281.669t-.682.294z' />
    </SvgIcon>
  )
}

function CloseSquare (props) {
  return (
    <SvgIcon
      className='close'
      fontSize='inherit'
      style={{ width: 14, height: 14 }}
      {...props}
    >
      <path d='M17.485 17.512q-.281.281-.682.281t-.696-.268l-4.12-4.147-4.12 4.147q-.294.268-.696.268t-.682-.281-.281-.682.294-.669l4.12-4.147-4.12-4.147q-.294-.268-.294-.669t.281-.682.682-.281.696 .268l4.12 4.147 4.12-4.147q.294-.268.696-.268t.682.281 .281.669-.294.682l-4.12 4.147 4.12 4.147q.294.268 .294.669t-.281.682zM22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0z' />
    </SvgIcon>
  )
}
const StyledTreeItem = withStyles(theme => ({
  iconContainer: {
    '& .close': {
      opacity: 0.3
    }
  },
  group: {
    marginLeft: 7,
    paddingLeft: 18,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`
  }
}))(props => <TreeItem {...props} />)

export default function ComponentTree () {
  const editStore = useSelector(state => state.edit)

  const [js, setJs] = React.useState({})

  const dispatch = useDispatch()

  const setComponentId = (e, id) => {
    dispatch(setActiveComponentId(id))
  }

  useEffect(() => {
    setJs(editStore.jsonData)
  })

  useEffect(() => {
    console.log(
      'Component Tree Re render',
      editStore.jsonData,
      editStore.isLoaded,
      editStore.jsonData.children
    )
    setJs({ ...editStore.jsonData })
  }, [editStore.jsonData])

  const renderTree = nodes => (
    <StyledTreeItem
      key={nodes.id}
      nodeId={String(nodes.id)}
      label={nodes.label}
      onClick={e => {
        setComponentId(e, nodes.id)
      }}
    >
      {Array.isArray(nodes.children)
        ? nodes.children.map(node => renderTree(node))
        : null}
    </StyledTreeItem>
  )

  return (
    <Box>
      <Typography variant='h5' sx={typographyDark}>
        Page Index
      </Typography>
      <Divider
        sx={{ borderBottomColor: colors.ns6, borderBottomWidth: '0.5px' }}
        variant='inset'
      />
      <TreeView
        aria-label='customized'
        defaultCollapseIcon={<MinusSquare />}
        defaultExpanded={['root']}
        defaultExpandIcon={<PlusSquare />}
        defaultEndIcon={<CloseSquare />}
        sx={{ height: 264, flexGrow: 1, maxWidth: 400, overflowY: 'auto' }}
      >
        {editStore.isLoaded === true &&
        Array.isArray(editStore.jsonData.children[1].children)
          ? editStore.jsonData.children[1].children.map(node =>
              renderTree(node)
            )
          : null}
      </TreeView>
      <AddSection />
    </Box>
  )
}
