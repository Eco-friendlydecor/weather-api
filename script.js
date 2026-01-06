const apiKey = "da2560e4efaf4a9aaf6162448250804";

function getWeather() {
  const location = document.getElementById("locationInput").value;
  const resultDiv = document.getElementById("result");

  if (location === "") {
    resultDiv.innerHTML = "❌ Please enter a location";
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        resultDiv.innerHTML = "❌ Location not found";
      } else {
        const temp = data.current.temp_c;
        const condition = data.current.condition.text;
        const city = data.location.name;
        const country = data.location.country;

        resultDiv.innerHTML = `
          🌍 <b>${city}, ${country}</b><br>
          🌡 Temperature: <b>${temp}°C</b><br>
          ☁ Condition: <b>${condition}</b>
        `;
      }
    })
    .catch(error => {
      resultDiv.innerHTML = "❌ Error fetching data";
      console.error(error);
    });
}
