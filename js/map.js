function initialize() {
  const mapOptions = {
    zoom: 16,
    center: { lat: 51.4895, lng: -0.096777 }, // koordinatalarni o'zgartirish mumkin
    mapTypeId: google.maps.MapTypeId.ROADMAP,
    scrollwheel: false,
    mapTypeControl: false,
    zoomControl: false,
    streetViewControl: false,
  };

  const mapElement = document.getElementById("map-canvas");
  const map = new google.maps.Map(mapElement, mapOptions);

  const marker = new google.maps.Marker({
    map: map,
    position: { lat: 51.4895, lng: -0.096777 }, // shu joy
  });

  const infoWindow = new google.maps.InfoWindow({
    content: "<b>Bu joy haqida ma'lumot</b>", // matnni xohlagancha o'zgartir
  });

  marker.addListener("click", function () {
    infoWindow.open(map, marker);
  });
}

window.addEventListener("load", initialize);
