import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import { Box } from '@mui/system'
import EditForm from '../src/components/Edit/CMSComponents'
import { colors } from '../styles/colors.module.css'
const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary
}))

export default function DirectionStack () {
  return (
    <div>
      <Stack fullWidth direction='row' spacing={2}>
        <Item>Item 1</Item>
        <Stack direction='column' spacing={2}>
          <Item>Item 2</Item>
          <Item>Item 2</Item>
          <Box sx={{ backgroundColor: colors.ns3 }}>
            <EditForm />
          </Box>
        </Stack>
        <Item>Item 3</Item>
      </Stack>
    </div>
  )
}
