import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}) {

    return (
        <div className="InfoBox">
            
            <div className="cardContent">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="/static/images/cards/contemplative-reptile.jpg"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <div>Temperature = {(info.temp - 273.15).toFixed(2)}&deg;C</div>
          <div>Min Temperature = {(info.tempMin - 273.15).toFixed(2)}&deg;C</div>
          <div>Max Temperature = {(info.tempMax - 273.15).toFixed(2)}&deg;C</div>
          <div>Humidity = {info.humidity}</div>
          <div>Weather = {info.weather}</div>
          {/* <div>Temperature = {info.info_like}</div> */}
        </Typography>
      </CardContent>
      
    </Card>
    </div>
    </div>
    )
}