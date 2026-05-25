const socket = io();


if (navigator.geolocation) {
    navigator.geolocation.watchPosition((position) => {
        const { latitude: lat, longitude: lng } = position.coords
        socket.emit("send-location", { lat, lng })
    }, (error) => {
        console.log(error)
    }, {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
    })

}

const map = L.map("map").setView([0, 0], 15);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: 'Map data &copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
    maxZoom: 18,
})
    .addTo(map);

const markers = {}

socket.on("recive-location", (data) => {
    const { id, lat, lng } = data
    console.log(data)
    if (markers[id]) {
        markers[id].setLatLng([lat, lng])
    }
    else {
        markers[id] = L.marker([lat, lng]).addTo(map)
    }
    map.setView([lat, lng], 18)

})

socket.on("user-disconnected", (id) => {
    if (markers[id]) {
        map.removeLayer(markers[id])
        delete markers[id]
    }
})