"use client";

import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { areas } from "@/content/areas";
import { site } from "@/content/site";
import type { ServiceArea } from "@/lib/types";

const HQ = site.location;

function markerHtml(kind: "hq" | "area" | "focus") {
  const size = kind === "hq" || kind === "focus" ? 18 : 12;
  const ring =
    kind === "hq" || kind === "focus"
      ? "0 0 0 3px rgb(198 161 91 / 0.28)"
      : "none";
  const background = kind === "area" ? "#8c7340" : "#c6a15b";

  return `<span style="
    display:block;
    width:${size}px;
    height:${size}px;
    border-radius:9999px;
    background:${background};
    border:2px solid #f4efe6;
    box-shadow:${ring};
  "></span>`;
}

export function JurisdictionMap({
  focusArea,
}: {
  /** When set, highlights this jurisdiction on the shared service-area map. */
  focusArea?: ServiceArea;
} = {}) {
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
        center: focusArea
          ? [focusArea.lat, focusArea.lng]
          : [HQ.lat, HQ.lng],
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

      const focusIcon = L.divIcon({
        className: "pip-map-marker",
        html: markerHtml("focus"),
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        popupAnchor: [0, -12],
      });

      const hqIsFocus =
        focusArea != null && focusArea.lat === HQ.lat && focusArea.lng === HQ.lng;

      const hqMarker = L.marker([HQ.lat, HQ.lng], { icon: hqIcon })
        .addTo(map)
        .bindPopup(
          hqIsFocus
            ? `<strong>${focusArea?.name ?? "Seattle"}</strong><br/><span style="opacity:0.7">WA · Current service area</span>`
            : `<strong>${HQ.name}</strong><br/><span style="opacity:0.7">${HQ.addressLocality}, ${HQ.addressRegion} ${HQ.postalCode}</span>`,
        );

      const bounds = L.latLngBounds([[HQ.lat, HQ.lng]]);
      const hqPoint: [number, number] = [HQ.lat, HQ.lng];
      let focusMarker: ReturnType<typeof L.marker> | null = hqIsFocus
        ? hqMarker
        : null;

      for (const area of areas.list) {
        const areaPoint: [number, number] = [area.lat, area.lng];
        bounds.extend(areaPoint);

        // HQ already marks this point — skip a stacked duplicate pin/line.
        if (area.lat === HQ.lat && area.lng === HQ.lng) {
          continue;
        }

        const isFocus = focusArea?.slug === area.slug;

        L.polyline([hqPoint, areaPoint], {
          color: "#c6a15b",
          weight: isFocus ? 1.75 : 1.25,
          opacity: isFocus ? 0.7 : 0.45,
          interactive: false,
        }).addTo(map);

        const marker = L.marker(areaPoint, {
          icon: isFocus ? focusIcon : areaIcon,
          zIndexOffset: isFocus ? 500 : 0,
        })
          .addTo(map)
          .bindPopup(
            isFocus
              ? `<strong>${area.name}</strong><br/><span style="opacity:0.7">WA · Current service area</span>`
              : `<strong>${area.name}</strong>`,
          );

        if (isFocus) focusMarker = marker;
      }

      // If focus area is not in the catalog list, still mark it.
      if (
        focusArea &&
        !areas.list.some((entry) => entry.slug === focusArea.slug)
      ) {
        const focusPoint: [number, number] = [focusArea.lat, focusArea.lng];
        bounds.extend(focusPoint);
        L.polyline([hqPoint, focusPoint], {
          color: "#c6a15b",
          weight: 1.75,
          opacity: 0.7,
          interactive: false,
        }).addTo(map);
        focusMarker = L.marker(focusPoint, { icon: focusIcon, zIndexOffset: 500 })
          .addTo(map)
          .bindPopup(
            `<strong>${focusArea.name}</strong><br/><span style="opacity:0.7">WA · Current service area</span>`,
          );
      }

      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 10 });
      mapRef.current = map;

      if (focusMarker) {
        focusMarker.openPopup();
      }

      // Ensure tiles paint after layout settles (grid / fonts).
      requestAnimationFrame(() => map.invalidateSize());
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [focusArea?.slug, focusArea?.lat, focusArea?.lng, focusArea?.name]);

  const label = focusArea
    ? `Map of Private I Plumbing service coverage focused on ${focusArea.name}, Washington`
    : `Map of ${site.serviceArea} service areas`;

  return (
    <div
      data-areas-map
      className="relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden bg-panel sm:max-w-lg lg:max-w-none"
    >
      <div
        ref={containerRef}
        className="pip-leaflet absolute inset-0 size-full"
        role="img"
        aria-label={label}
      />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(198_161_91/0.35)]" />
    </div>
  );
}
