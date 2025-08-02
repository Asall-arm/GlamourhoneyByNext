"use client";

import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function Map() {
  useEffect(() => {
    if (document.getElementById("map")) return;

    document.getElementById("contact-map").innerHTML =
      "<div id='map' style='height: 345px'></div>";

    const map = L.map("map").setView([35.700105, 51.400394], 14);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
    }).addTo(map);

    L.marker([35.700105, 51.400394], {
      icon: L.icon({
        popupAnchor: [12,6],
        iconUrl: 'images/map/marker-icon.png',
        shadowUrl: 'images/map/marker-shadow.png'
      })
    })
      .addTo(map)
      .bindPopup("<b>glamourhoney</b>")
      .openPopup();
  }, []);

  return <div id="contact-map"></div>;
}