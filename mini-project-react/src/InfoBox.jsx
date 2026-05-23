import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';



export default function InfoBox({ info }){
    const INIT_URL = 
    "https://images.unsplash.com/photo-1722858344552-7acf888a7046?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
     const HOT_URL =
     "https://images.unsplash.com/photo-1588000196611-0c3fcc279899?q=80&w=914&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
      const COLD_URL =
      "https://images.unsplash.com/photo-1519863436079-8436f74be632?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
      const RAIN_URL =
      "https://images.unsplash.com/photo-1620385019253-b051a26048ce?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(
        <div className="InfoBox">
           
        <div className="cardContainer">    
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={
          info.humidity > 80
            ? RAIN_URL
            : info.temp > 30
            ? HOT_URL
            : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}{
          info.humidity > 80
            ? <ThunderstormIcon />
            : info.temp > 30
            ? <SunnyIcon />
            : <AcUnitIcon />
         }  
            
         

        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>

            <p>Temperature: {info.temp}°C</p>
            <p>Humidity: {info.humidity}%</p>
            <p>Min Temp: {info.tempMin}°C</p>
            <p>Max Temp: {info.tempMax}°C</p>
            <p> The weather can be described as <i>{info.weather}</i> and feels like: {info.feelsLike}°C</p>
          
        </Typography>
      </CardContent>
     
    </Card>
    </div>
    </div>
    );
}
