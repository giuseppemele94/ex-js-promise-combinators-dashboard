/**
EX DASHBOARD CITTA'
 *
 */


//Funzione asincrona che riceve una città come input e recupera simultaneamente
// 1)Nome completo della città e paese
// 2)Meteo attuale
// 3) Nome dell'aeroporto principale 
const getDashboardData = async (query) => {

    //utilizzo promise all per eseguire piu richieste in parallelo
    // 1) destinazione
    // 2) meteo 
    // 3) nome dell'aeroporto
    const [cityResponse, weatherResponse, airportResponse] = await Promise.all(
        [fetch(`http://localhost:3333/destinations?search=${query}`),
        fetch(`http://localhost:3333/weathers?search=${query}`),
        fetch(`http://localhost:3333/airports?search=${query}`)
        ]
    );

    //ogni fetch restituisce una Response che dobbiamo trasformare in JSON
    const cityData = await cityResponse.json();
    const weatherData = await weatherResponse.json();
    const airportData = await airportResponse.json();

    // Restituisco un oggetto con i dati aggregati;
    // essendo una funzione async, questo valore verrà risolto automaticamente in una Promise
    return {
        city: cityData[0].name,
        country: cityData[0].country,
        temperature: weatherData[0].temperature,
        weather: weatherData[0].weather_description,
        airport: airportData[0].name

    };

}


getDashboardData('vienna')
    .then(data => {
        console.log('Dasboard data:', data);
        console.log(
            `${data.city} is in ${data.country}.\n` +
            `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n` +
            `The main airport is ${data.airport}.\n`
        );
    })
    .catch(error => console.error(error));