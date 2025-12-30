let weather = {
    fetchWeather: function(city, state='', country='') {
        const geoApiUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${city},${state},${country}&limit=1&appid=${apiKey}`;

        fetch(geoApiUrl)
            .then(response => response.json())
            .then(data => {
                // Extract latitude and longitude coordinates from the response
                const { lat, lon } = data[0];

                // fetch weather data
                this.getWeather(lat, lon, apiKey);
            })
            .catch(error => {
                console.error('Error fetching location data:', error);
            });
    },

    getWeather: function(lat, lon, apiKey) {
        const weatherApiUrl = `http://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

        fetch(weatherApiUrl)
            .then(response => response.json())
            .then(data => {
                // Once weather data is fetched, display it
                this.displayWeather(data);
            })
            .catch(error => {
                console.error('Error fetching weather data:', error);
            });
    },

    displayWeather: function(data) {
        const { name } = data;
        const { icon, description } = data.weather[0];
        const { temp, humidity } = data.main;
        const { speed } = data.wind;
        const countryCode = data.sys.country;
        console.log(name, countryCode, icon, description, temp, humidity, speed);
        document.querySelector(".city").innerText = "Weather in " + name + " " + countryCode;
        document.querySelector(".icon").src = "https://openweathermap.org/img/wn/" + icon + ".png";
        // Convert the first letter of the description to uppercase
        const capitalizedDescription = description.charAt(0).toUpperCase() + description.slice(1);
        document.querySelector(".description").innerText = capitalizedDescription;
        document.querySelector(".temp").innerText = temp + "°C";
        document.querySelector(".humidity").innerText = "Humidity: " + humidity + "%";
        document.querySelector(".wind").innerText = "Wind speed: " + speed + " km/h";
    },

    search: function () {
        this.fetchWeather(document.querySelector(".search-bar").value);
    },
};

document.querySelector(".search button").addEventListener("click", function () {
  weather.search();
});

document
  .querySelector(".search-bar")
  .addEventListener("keyup", function (event) {
    if (event.key == "Enter") {
      weather.search();
    }
  });


// weather.fetchWeather(City,ON);
// // Usage
 const city = 'London';
 const state = 'ON';
 const country = 'CA';
 const apiKey = 'cb881da0288cbe9d6b126b31889fcf04';

weather.fetchWeather(city, state, country);
