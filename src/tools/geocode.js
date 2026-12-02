const request = require('request')

const geocode = (address, callback) => {
    const token = process.env.MAPBOX_TOKEN
    if (!token) {
        return callback('Location service is not configured.', undefined)
    }
    const url = 'https://api.mapbox.com/geocoding/v5/mapbox.places/' + encodeURIComponent(address) + '.json?limit=1&access_token=' + token

    request({ url, json: true, timeout: 15000 }, (error, response) => {
        if (error) {
            return callback('Unable to connect to the location service. Please try again.', undefined)
        }
        if (!response.body || response.statusCode !== 200 || response.body.message) {
            return callback('The location service is unavailable. Please try again later.', undefined)
        }
        if (!response.body.features || response.body.features.length === 0) {
            return callback('Location not found. Please check the country or city name.', undefined)
        }

        // Mapbox returns coordinates in this order: longitude, latitude.
        callback(undefined, {
            latitude: response.body.features[0].center[1],
            longitude: response.body.features[0].center[0]
        })
    })
}

module.exports = geocode
