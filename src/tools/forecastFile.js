const request = require('request')

const forecast = (latitude, longitude, callback) => {
    const key = process.env.WEATHER_API_KEY
    if (!key) {
        return callback('Weather service is not configured.', undefined)
    }
    const url = 'https://api.weatherapi.com/v1/current.json?key=' + key + '&q=' + latitude + ',' + longitude

    request({ url, json: true, timeout: 15000 }, (error, response) => {
        if (error) {
            return callback('Unable to connect to the weather service. Please try again.', undefined)
        }
        if (!response.body || response.statusCode !== 200 || response.body.error) {
            return callback('The weather service is unavailable. Please try again later.', undefined)
        }
        if (!response.body.current || typeof response.body.current.temp_c !== 'number') {
            return callback('Temperature is unavailable for this location.', undefined)
        }

        callback(undefined, response.body.current.temp_c)
    })
}

module.exports = forecast
