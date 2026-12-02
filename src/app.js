const express = require('express')
const path = require('path')
const hbs = require('hbs')
const geocode = require('./tools/geocode')
const forecast = require('./tools/forecastFile')

const app = express()
const port = process.env.PORT || 3000

const publicDirectory = path.join(__dirname, '../public')
const viewsDirectory = path.join(__dirname, '../Temp1/views')
const partialsPath = path.join(__dirname, '../Temp1/partials')

app.use(express.static(publicDirectory))
app.set('view engine', 'hbs')
app.set('views', viewsDirectory)
hbs.registerPartials(partialsPath)

app.get('/', (req, res) => {
    res.render('index', {
        title: 'Weather App'
    })
})

app.get('/weather', (req, res) => {
    if (typeof req.query.address !== 'string' || !req.query.address.trim()) {
        return res.send({ error: 'Please enter a country or city name.' })
    }

    const address = req.query.address.trim()

    geocode(address, (error, data) => {
        if (error) {
            return res.send({ error })
        }

        forecast(data.latitude, data.longitude, (error, forecastData) => {
            if (error) {
                return res.send({ error })
            }

            res.send({
                country: address,
                latitude: data.latitude,
                longitude: data.longitude,
                temperature: forecastData
            })
        })
    })
})

app.get('*', (req, res) => {
    res.status(404).send('404 Page Not Found')
})

app.listen(port, () => {
    console.log('Weather App: http://localhost:' + port)
})
