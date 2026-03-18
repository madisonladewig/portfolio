import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

import WorkIcon from '@mui/icons-material/Work';
import EmailIcon from '@mui/icons-material/Email';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';

import { dashboardData } from '../dashboard-data';

let cardArray = [];

//The image key + the React icon value is not a property of the object in my data, so I am using an array to contain it instead of hard-coding the React icons in:
let imageArray = [WorkIcon, EmailIcon, PeopleOutlineIcon]

let x = 0;

//Object.entries returns an array of key-value pairs from the passed in object:
Object.entries(dashboardData).forEach(([key, value]) => {
    
  //Need to check if the value of each object in the array is an array (which we don't want) b/c these are the job applications):
  if (!Array.isArray(value))
  {
    //Only want the objects that do not have an array (i.e., are part of the job_application_data array):
    cardArray.push([key, value]);
    //console.log(value);

    //Adding 
    value.image = imageArray[x];
  }

  x += 1;
})

//I don't want to manually splice the data in dashboard-data.js.
//I want the data to be automatically spliced based on whether an object has an array (meaning it is data for the table, not the card).
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray
const cardsWithPropsNames = cardArray.map(([key, value]) => ({
  //Taking the first char of the title, making it uppercase, and then adding the rest of the chars of the key to the string:
  image: value.image,
  title: key.charAt(0).toUpperCase() + key.slice(1),
  description: value.total,
  subDescription: value.last_month
}));

//console.log(cardsWithPropsNames);

export default function DashboardCard() {
  return (
    /*Grid is the parent container. Restricting the whole container to 90 of the window width and centering it on the page with margin 0 auto.*/
    <Grid container spacing={1} style={{ width: "90vw", margin: "0 auto"}}>
    {cardsWithPropsNames.map((card) => (
    <Grid size={4} style={{marginTop: "1rem", marginBottom: "1rem"}}>
      <Card variant="outlined">
          <React.Fragment>
            <CardContent>
              {/* Added a parent container here to add flex b/c I want the img and the text to be center aligned vertically */}
              <div style={{display: "flex", alignItems: "center"}}>
                {/* I know this is right but need to review; don't understand: */}
                {/*Because the parent container (div) has display: flex, the children do not need display: inline anymore.*/}
                {card.image && <card.image style={{marginRight: "0.5rem"}}/>}
                <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
                {card.title}</Typography>
              </div>
              <Typography variant="h5">{card.description}</Typography>
              <Typography gutterBottom display="inline" sx={{ color: 'text.secondary', fontSize: 14 }}>
              +{card.subDescription} this month</Typography>
            </CardContent>
          </React.Fragment>
      </Card>
    </Grid>
    ))}
    </Grid>
  );
}