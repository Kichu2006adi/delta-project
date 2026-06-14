let map_token=maptoken;
console.log(map_token);
const key =map_token;
const map = new maplibregl.Map({
    container: 'map', // container id
    style: `https://api.maptiler.com/maps/streets-v4/style.json?key=${key}`, // style URL
    center: listing.geometry.coordinates, // starting position [lng, lat]
    zoom: 9 // starting zoom
});
const marker = new maplibregl.Marker({color:'red'})
.setLngLat(listing.geometry.coordinates)
.setPopup(new maplibregl.Popup({ offset: 25 }).setHTML(
        `<h4>${listing.location},${listing.country}</h4><p>Exact location provided after booking</p>`
    ))
.addTo(map);