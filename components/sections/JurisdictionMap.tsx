"use client";

import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { areas } from "@/content/areas";
import { site } from "@/content/site";

const HQ = site.location;

function markerHtml(kind: "hq" | "area") {
  const size = kind === "hq" ? 18 : 12;
  const ring = kind === "hq" ? "0 0 0 3px rgb(198 161 91 / 0.28)" : "none";
  return `<span style="
    display:block;
    width:${size}px;
    height:${size}px;
    border-radius:9999px;
    background:${kind === "hq" ? "#c6a15b" : "#8c7340"};
    border:2px solid #f4efe6;
    box-shadow:${ring};
  "></span>`;
}

export function JurisdictionMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    let cancelled = false;

    void (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      const map = L.map(containerRef.current, {
        center: [HQ.lat, HQ.lng],
        zoom: 9,
        zoomControl: false,
        attributionControl: true,
        scrollWheelZoom: false,
      });

      L.control.zoom({ position: "topright" }).addTo(map);

      const cartoBasemap = process.env.NEXT_PUBLIC_CARTO_BASEMAP;
      const tileUrl = cartoBasemap
        ? `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(cartoBasemap)}`
        : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

      L.tileLayer(tileUrl, {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      const hqIcon = L.divIcon({
        className: "pip-map-marker",
        html: markerHtml("hq"),
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        popupAnchor: [0, -12],
      });

      const areaIcon = L.divIcon({
        className: "pip-map-marker",
        html: markerHtml("area"),
        iconSize: [12, 12],
        iconAnchor: [6, 6],
        popupAnchor: [0, -10],
      });

      L.marker([HQ.lat, HQ.lng], { icon: hqIcon })
        .addTo(map)
        .bindPopup(`<strong>${HQ.name}</strong><br/><span style="opacity:0.7">Seattle</span>`);

      const bounds = L.latLngBounds([[HQ.lat, HQ.lng]]);
      const hqPoint: [number, number] = [HQ.lat, HQ.lng];

      for (const area of areas.list) {
        const areaPoint: [number, number] = [area.lat, area.lng];
        bounds.extend(areaPoint);

        // HQ already marks Seattle — skip a stacked duplicate pin/line.
        if (area.lat === HQ.lat && area.lng === HQ.lng) continue;

        L.polyline([hqPoint, areaPoint], {
          color: "#c6a15b",
          weight: 1.25,
          opacity: 0.45,
          interactive: false,
        }).addTo(map);

        L.marker(areaPoint, { icon: areaIcon })
          .addTo(map)
          .bindPopup(`<strong>${area.name}</strong>`);
      }

      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 10 });
      mapRef.current = map;

      // Ensure tiles paint after layout settles (grid / fonts).
      requestAnimationFrame(() => map.invalidateSize());
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      data-areas-map
      className="relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden bg-panel sm:max-w-lg lg:max-w-none"
    >
      <div
        ref={containerRef}
        className="pip-leaflet absolute inset-0 size-full"
        role="img"
        aria-label={`Map of ${site.serviceArea} service areas`}
      />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(198_161_91/0.35)]" />
    </div>
  );
}
