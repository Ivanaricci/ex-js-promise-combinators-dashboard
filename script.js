
async function getDashboardData(query) {
    const base = 'http://localhost:3333';

    // url per le tre chiamate API
    const destURL = `${base}/destinations?search=${encodeURIComponent(query)}`;
    const weatherURL = `${base}/weathers?search=${encodeURIComponent(query)}`;
    const airportURL = `${base}/airports?search=${encodeURIComponent(query)}`;


    // le 3 chiamate in parallelo
    try {
        const [destRes, weatherRes, airportRes] = await Promise.all([
            fetch(destURL),
            fetch(weatherURL),
            fetch(airportURL)
        ]);

        // controllo le risposte
        if (!destRes.ok || !weatherRes.ok || !airportRes.ok) {
            throw new Error(
                `Risposta fallita: destinazione:${destRes.status} meteo: ${weatherRes.status} aereoporto:${airportRes.status}`
            )
        }


        // converto le risposte in json in parallelo
        const [destData, weatherData, airportData] = await Promise.all([
            destRes.json(),
            weatherRes.json(),
            airportRes.json()
        ]);

        // Prendo il primo elemento dell'array che mi ritornno le API
        const dest = Array.isArray(destData) ? destData[0] : destData;
        const weather = Array.isArray(weatherData) ? weatherData[0] : weatherData;
        const airport = Array.isArray(airportData) ? airportData[0] : airportData;

        // i risultati esistono?
        if (!dest) throw new Error('Non ci sono risultati per la destinazione');
        if (!weather) throw new Error('Non ci sono risultati per il meteo');
        if (!airport) throw new Error('Non ci sono risultati per nome aereoporto');


        // rinomino 
        const result = {
            city: dest.name ?? null,
            country: dest.country ?? null,
            temperature: weather.temperature ?? null,
            weather: weather.weather_description ?? null,
            airport: airport.name ?? null
        }

        console.log(`City: ${result.city}`);
        console.log(`Country: ${result.country}`);
        console.log(`Temperature: ${result.temperature}`);
        console.log(`Weather: ${result.weather}`);
        console.log(`Airport: ${result.airport}`);

        return result;
    }


    catch (error) {
        console.error(error);
        throw error


    }
}


getDashboardData('london')
    .then(data => {
        console.log()
    })