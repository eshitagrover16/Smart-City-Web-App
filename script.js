
function showSection(section) {
    document.getElementById("mapSection").classList.add("hidden");
    document.getElementById("trafficSection").classList.add("hidden");
    document.getElementById("pollutionSection").classList.add("hidden");

    if (section === "map") {
        document.getElementById("mapSection").classList.remove("hidden");
    } else if (section === "traffic") {
        document.getElementById("trafficSection").classList.remove("hidden");
    } else {
        document.getElementById("pollutionSection").classList.remove("hidden");
    }
}


let map = L.map('map').setView([31.1048, 77.1734], 13); 

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
}).addTo(map);


let parkingSpots = [
    { lat: 31.1048, lng: 77.1734, name: "Parking A" },
    { lat: 31.1080, lng: 77.1700, name: "Parking B" },
    { lat: 31.1000, lng: 77.1800, name: "Parking C" }
];

parkingSpots.forEach(spot => {
    L.marker([spot.lat, spot.lng])
        .addTo(map)
        .bindPopup(spot.name + "<br>Available");
});


const trafficCtx = document.getElementById('trafficChart');

new Chart(trafficCtx, {
    type: 'line',
    data: {
        labels: ['9AM', '11AM', '1PM', '3PM', '5PM'],
        datasets: [{
            label: 'Traffic Level',
            data: [30, 50, 80, 60, 90],
            fill: false,
            tension: 0.3
        }]
    }
});


const pollutionCtx = document.getElementById('pollutionChart');

new Chart(pollutionCtx, {
    type: 'bar',
    data: {
        labels: ['AQI', 'PM2.5', 'PM10'],
        datasets: [{
            label: 'Pollution Level',
            data: [120, 60, 90],
            borderWidth: 1
        }]
    }
});