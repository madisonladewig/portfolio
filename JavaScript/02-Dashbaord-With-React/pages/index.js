import NavBar from '../components/NavBar.jsx';
import DashboardCard from '../components/DashboardCard.jsx';
import ApplicationDataTable from '../components/ApplicationDataTable.jsx';

import PsychologyAltIcon from '@mui/icons-material/PsychologyAlt';



//Done by default:
//import App from './_app.js';

export default function Home() {
  return (
    //Need to return more than a single component; use fragment:
    <>
      <NavBar/>
      <main>
        {/* The  component goes here in the main section of the page; we then pass in the values for each prop of DashboardCard*/}
        <DashboardCard/>
        <ApplicationDataTable />
      </main>
    </>
  );
}
