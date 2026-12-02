let form = document.getElementById('form1')

form.addEventListener('submit', (e) => {
    e.preventDefault()
    weatherFun()
})

const errorF = document.getElementById('error')
const countryF = document.getElementById('country')
const latitudeF = document.getElementById('latitude')
const longitudeF = document.getElementById('longitude')
const temperatureF = document.getElementById('temperature')
const buttonF = document.getElementById('search-button')

let weatherFun = async () => {
    errorF.innerText = ''
    countryF.innerText = ''
    latitudeF.innerText = ''
    longitudeF.innerText = ''
    temperatureF.innerText = ''
    buttonF.innerText = 'Loading...'

    try {
        const address = document.getElementById('address').value
        const res = await fetch('/weather?address=' + address)
        const data = await res.json()

        if (data.error) {
            errorF.innerText = data.error
        }
        else {
            countryF.innerText = 'Country: ' + data.country
            latitudeF.innerText = 'Latitude: ' + data.latitude
            longitudeF.innerText = 'Longitude: ' + data.longitude
            temperatureF.innerText = 'Temperature: ' + data.temperature + '°C'
        }
    }
    catch (e) {
        console.log(e)
        errorF.innerText = 'Unable to connect. Please try again.'
    }

    buttonF.innerText = 'Get Weather'
}
