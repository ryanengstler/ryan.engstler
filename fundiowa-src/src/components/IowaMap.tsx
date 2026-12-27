import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { COUNTIES, COUNTY_BY_NAME } from "../data/load";
import type { City, MapLayer } from "../data/types";
import { CD_COLORS, DOT_COLORS, RPA_COLORS, fillFor } from "../lib/colors";
import { RPA } from "../data/catalog";

type CountyProps = {
  name: string;
  geoid: string;
  congressional: number;
};

type Props = {
  city: City;
  layer: MapLayer;
  selectedCounty: string;
  onCountyClick: (name: string) => void;
};

export function IowaMap({ city, layer, selectedCounty, onCountyClick }: Props) {
  const host = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const geoRef = useRef<L.GeoJSON | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const clickRef = useRef(onCountyClick);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    clickRef.current = onCountyClick;
  }, [onCountyClick]);

  useEffect(() => {
    if (!host.current) return;
    const map = L.map(host.current, {
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: false,
    }).setView([42.05, -93.5], 7);
    map.attributionControl.setPrefix("");
    map.attributionControl.addAttribution("County boundaries: U.S. Census Bureau cartographic files");
    mapRef.current = map;

    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}iowa-counties.geojson`)
      .then((r) => {
        if (!r.ok) throw new Error("Could not load county boundaries");
        return r.json();
      })
      .then((geo) => {
        if (cancelled || !mapRef.current) return;
        const layerGroup = L.geoJSON(geo, {
          style: () => ({ weight: 1, color: "#ffffff", fillOpacity: 0.86 }),
          onEachFeature: (feature, lyr) => {
            const name = (feature.properties as CountyProps).name;
            lyr.bindTooltip(name + " County", { sticky: true });
            lyr.on("click", () => clickRef.current(name));
          },
        }).addTo(map);
        geoRef.current = layerGroup;
        const reveal = () => {
          if (cancelled || !mapRef.current) return;
          map.invalidateSize({ animate: false });
          const size = map.getSize();
          if (size.x < 40 || size.y < 40) {
            window.requestAnimationFrame(reveal);
            return;
          }
          const bounds = layerGroup.getBounds();
          map.setMaxBounds(bounds);
          map.options.maxBoundsViscosity = 1;
          map.fitBounds(bounds, { padding: [12, 12], animate: false });
          setReady(true);
        };
        reveal();
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : "Could not load county boundaries";
        setError(message);
      });

    const onResize = () => map.invalidateSize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      map.remove();
      mapRef.current = null;
      geoRef.current = null;
      markerRef.current = null;
      setReady(false);
    };
  }, []);

  useEffect(() => {
    const geo = geoRef.current;
    if (!ready || !geo) return;
    geo.eachLayer((lyr) => {
      const feature = (lyr as L.Layer & { feature?: { properties: CountyProps } }).feature;
      if (!feature) return;
      const county = COUNTY_BY_NAME.get(feature.properties.name);
      if (!county) return;
      const selected = county.name === selectedCounty;
      (lyr as L.Path).setStyle({
        fillColor: fillFor(layer, county),
        fillOpacity: selected ? 0.95 : 0.78,
        color: selected ? "#0a0a0a" : "#ffffff",
        weight: selected ? 3 : 1,
      });
      if (selected) (lyr as L.Path).bringToFront();
    });
  }, [layer, selectedCounty, ready]);

  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map) return;
    if (markerRef.current) {
      markerRef.current.remove();
      markerRef.current = null;
    }
    const width = Math.max(72, city.name.length * 8);
    const icon = L.divIcon({
      className: "",
      html: '<div class="city-pin">' + city.name + "</div>",
      iconSize: [width, 24],
      iconAnchor: [width / 2, 12],
    });
    const marker = L.marker([city.lat, city.lon], { icon, title: city.name + ", Iowa" }).addTo(map);
    markerRef.current = marker;
    let focused = false;
    const focusCity = () => {
      if (!mapRef.current) return;
      map.invalidateSize({ animate: false });
      const size = map.getSize();
      if (size.x < 40 || size.y < 40) return;
      if (!focused) {
        map.setView([city.lat, city.lon], 8, { animate: false });
        focused = true;
      }
    };
    focusCity();
    const timer = window.setTimeout(focusCity, 160);
    const observer = new ResizeObserver(() => { focusCity(); });
    if (host.current) observer.observe(host.current);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [city, ready]);

  const legend =
    layer === "congressional"
      ? [1, 2, 3, 4].map((n) => ({ label: "IA-0" + n, color: CD_COLORS[n] }))
      : layer === "dot"
        ? [1, 2, 3, 4, 5, 6].map((n) => ({ label: "DOT District " + n, color: DOT_COLORS[n] }))
        : COUNTIES.reduce<{ label: string; color: string }[]>((acc, c) => {
            if (acc.some((x) => x.label.startsWith("RPA " + c.rpa + ":"))) return acc;
            acc.push({ label: "RPA " + c.rpa + ": " + RPA[c.rpa].name.replace(/ \(RPA \d+\)/, ""), color: RPA_COLORS[c.rpa] });
            return acc;
          }, []);

  return (
    <div className="map-wrap">
      {error ? <p className="note">{error}</p> : null}
      <div ref={host} className="map" role="application" aria-label="Interactive map of Iowa counties and the selected city" />
      <div className="legend" aria-label="Map color legend">
        {legend.map((item) => (
          <span key={item.label}><i className="swatch" style={{ background: item.color }} />{item.label}</span>
        ))}
      </div>
    </div>
  );
}
