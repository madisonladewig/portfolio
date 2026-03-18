import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

//Have to use { } because the function is not default:
import { dashboardData } from "../dashboard-data.js";

const myData = dashboardData.job_application_data;
const dataArray = myData.map((item) => {
  return item;
});

export default function BasicTable(props) {
  return (
    <TableContainer style={{ width: "90vw", margin: "0 auto", marginBottom: "1rem"}} component={Paper}>
      <Table style={{ width: "100%"}} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell align="left">Company</TableCell>
            <TableCell align="right">Position</TableCell>
            <TableCell align="right">Applied</TableCell>
            <TableCell align="right">Response</TableCell>
            <TableCell align="right">Interview</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {dataArray.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align="left">{row.company}</TableCell>
              <TableCell align="right">{row.position}</TableCell>
              <TableCell align="right">{row.applied}</TableCell>
              <TableCell align="right">{row.response}</TableCell>
              <TableCell align="right">{row.interview}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}