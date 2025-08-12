const apiKey = "fb27d7a87e9045c06cfe0887e85898bf"; // Replace with your OpenWeatherMap API key
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const url = `${apiUrl}?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("cityName").textContent = data.name;
      document.getElementById("temperature").textContent = `Temperature: ${data.main.temp} °C`;
      document.getElementById("description").textContent = `Weather: ${data.weather[0].description}`;
      document.getElementById("error").textContent = "";
    })
    .catch(error => {
      document.getElementById("error").textContent = "Error: City not found or API issue";
      document.getElementById("cityName").textContent = "";
      document.getElementById("temperature").textContent = "";
      document.getElementById("description").textContent = "";
    });
}