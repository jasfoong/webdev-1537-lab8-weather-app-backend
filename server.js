const express = require("express");
const app = express()

const cors = require("cors")
const axios = require("axios")

app.use(cors())

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
});

PORT = 3000;

app.listen(PORT, () => {
    console.log(`The server is up and listening on PORT ${PORT}`)
})

app.get('/weather', async (req, res) => {
    const responseJSON = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${req.query.city}&appid=b660f3402c54cb9a9c48f89c35249e5c&units=metric`)
    
    const weatherData = {
        temperature: responseJSON.data.main.temp,
        description: responseJSON.data.weather[0].description,
        icon: responseJSON.data.weather[0].icon,
    }

    res.json(weatherData)
})