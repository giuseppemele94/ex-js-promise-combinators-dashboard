/**
BONUS 1 - Risultato vuoto
Se l’array di ricerca è vuoto, invece di far fallire l'intera funzione, 
semplicemente i dati relativi a quella chiamata verranno settati a null e 
 la frase relativa non viene stampata. Testa la funzione con la query “vienna” (non trova il meteo).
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
        city: cityData[0] ? cityData[0].name : null ,
        country: cityData[0] ? cityData[0].country : null,
        temperature: weatherData[0] ? weatherData[0].temperature : null,
        weather: weatherData[0] ? weatherData[0].weather_description : null,
        airport: airportData[0] ? airportData[0].name : null

    };

}

getDashboardData('vienna')
    .then(data => {
        console.log('Dashboard data:', data);

        if (data.city && data.country) {
            console.log(`${data.city} is in ${data.country}.`);
        }

        if (data.temperature !== null && data.weather !== null) {
            console.log(`Today there are ${data.temperature} degrees and the weather is ${data.weather}.`);
        }

        if (data.airport) {
            console.log(`The main airport is ${data.airport}.`);
        }
    })
    .catch(error => console.error(error));