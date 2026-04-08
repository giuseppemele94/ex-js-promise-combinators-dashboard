/**
BONUS 2 - Chiamate fallite
Attualmente, se una delle chiamate fallisce, Promise.all() rigetta l'intera operazione.

Modifica getDashboardData() per usare Promise.allSettled(), in modo che:
Se una chiamata fallisce, i dati relativi a quella chiamata verranno settati a null.
Stampa in console un messaggio di errore per ogni richiesta fallita.
Testa la funzione con un link fittizio per il meteo (es. https://www.meteofittizio.it).
 *
 */


const getDashboardData = async (query) => {

    //uso promise.allSettled per eseguire tutte le richieste in parallelo
    //senza bloccare tutto se una di queste fallisce 
    const results = await Promise.allSettled([
        fetch(`http://localhost:3333/destinations?search=${query}`)
            .then(res => res.json()),
        fetch(`http://localhost:3333/weathers?search=${query}`)
            .then(res => res.json()),
        fetch(`http://localhost:3333/airports?search=${query}`)
            .then(res => res.json())
    ]);


    // se la richiesta destination va a buon fine prendo i dati
    // altrimenti stampo errore e imposto array vuoto
    const cityData = results[0].status === "fulfilled"
        ? results[0].value
        : (console.error("Errore nel recupero della destinazione"), results[0].reason, []);

    // Se la richiesta weather va a buon fine, prendo i dati;
    // altrimenti stampo errore e imposto array vuoto
    const weatherData = results[1].status === "fulfilled"
        ? results[1].value
        : (console.error("Errore nel recupero del meteo:", results[1].reason), []);

    // Se la richiesta airport va a buon fine, prendo i dati;
    // altrimenti stampo errore e imposto array vuoto
    const airportData = results[2].status === "fulfilled"
        ? results[2].value
        : (console.error("Errore nel recupero dell'aeroporto:", results[2].reason), []);

    // Restituisco un oggetto con i dati aggregati;
    // essendo una funzione async, questo valore verrà risolto automaticamente in una Promise
    return {
        city: cityData[0] ? cityData[0].name : null,
        country: cityData[0] ? cityData[0].country : null,
        temperature: weatherData[0] ? weatherData[0].temperature : null,
        weather: weatherData[0] ? weatherData[0].weather_description : null,
        airport: airportData[0] ? airportData[0].name : null

    };

}

getDashboardData('london')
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