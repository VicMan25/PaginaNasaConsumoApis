const apiKey = 'hKhc6ExCOg926LoY2eKDJzBMdnsismcSqM7mOLnd';

function fetchMarsWeather() {
    const errorMessage = document.getElementById('error-message');
    const weatherData = document.getElementById('weatherData');
    weatherData.innerHTML = '';
    errorMessage.textContent = '';

    const weatherUrl = `https://api.nasa.gov/insight_weather/?api_key=${apiKey}&feedtype=json&ver=1.0`;

    fetch(weatherUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log(data);

            const solKeys = data.sol_keys;
            let hasData = false;

            solKeys.forEach(sol => {
                const solData = data[sol];

                if (solData && solData.AT && solData.HWS && solData.PRE) {
                    hasData = true;
                    const row = document.createElement('tr');
                    row.innerHTML = `
                                <td>${solData.Last_UTC || 'N/A'}</td>
                                <td>${sol}</td>
                                <td>${solData.AT.av || 'N/A'} °C</td>
                                <td>${solData.HWS.av || 'N/A'} m/s</td>
                                <td>${solData.PRE.av || 'N/A'} Pa</td>
                            `;
                    weatherData.appendChild(row);
                } else {
                    console.warn(`No valid weather data for sol ${sol}`);
                }
            });

            if (!hasData) {
                errorMessage.textContent = 'No weather data available for the selected sols.';
            }
        })
        .catch(error => {
            errorMessage.textContent = 'An error occurred while fetching Mars weather data: ' + error.message;
            console.error('Error fetching Mars weather:', error);
        });
}