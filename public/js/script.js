const form = document.getElementById('form1')
const addressF = document.getElementById('address')
const errorF = document.getElementById('error')
const resultsF = document.getElementById('results')
const countryF = document.getElementById('country')
const latitudeF = document.getElementById('latitude')
const longitudeF = document.getElementById('longitude')
const temperatureF = document.getElementById('temperature')
const buttonF = document.getElementById('search-button')
const buttonTextF = document.getElementById('button-text')
const spinnerF = document.getElementById('spinner')
const loadingF = document.getElementById('loading')

form.addEventListener('submit', (e) => {
    e.preventDefault()
    weatherFun()
})

const weatherFun = async () => {
    const address = addressF.value.trim()
    errorF.hidden = true
    resultsF.hidden = true

    if (!address) {
        errorF.innerText = 'Please enter a country or city name.'
        errorF.hidden = false
        addressF.focus()
        return
    }

    buttonF.disabled = true
    addressF.disabled = true
    buttonTextF.hidden = true
    spinnerF.hidden = false
    loadingF.hidden = false
    form.setAttribute('aria-busy', 'true')

    try {
        const res = await fetch('/weather?address=' + encodeURIComponent(address))
        if (!res.ok) {
            throw new Error('Request failed')
        }
        const data = await res.json()

        if (data.error) {
            errorF.innerText = data.error
            errorF.hidden = false
        } else {
            countryF.innerText = data.country
            latitudeF.innerText = data.latitude
            longitudeF.innerText = data.longitude
            temperatureF.innerText = data.temperature
            resultsF.hidden = false
        }
    } catch (e) {
        errorF.innerText = 'Unable to get the weather. Check your connection and try again.'
        errorF.hidden = false
    }

    buttonF.disabled = false
    addressF.disabled = false
    buttonTextF.hidden = false
    spinnerF.hidden = true
    loadingF.hidden = true
    form.setAttribute('aria-busy', 'false')
}
