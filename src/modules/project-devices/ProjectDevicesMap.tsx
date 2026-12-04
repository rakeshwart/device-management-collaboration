import {
  divIcon,
  latLngBounds,
  map as createMap,
  marker,
  polygon,
  tileLayer,
  type Map as LeafletMap,
  type Marker,
  type Polygon,
} from 'leaflet';
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

import type { Device } from '../../data/devices';
import { deviceMarkerUrl, deviceReportingState } from '../../data/mapMarkers';

const SATELLITE_TILES =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const PIN_SIZE = 40;

type ProjectDevicesMapProps = {
  boundaryPositions: [number, number][];
  devices: Device[];
  selectedDeviceId: string | null;
  onSelectDevice: (deviceId: string) => void;
};

function pinIcon(url: string, selected: boolean) {
  const className = selected ? 'map-pin map-pin-selected' : 'map-pin';
  return divIcon({
    className,
    html: `<img class="map-pin-image" alt="" src="${url}" width="${PIN_SIZE}" height="${PIN_SIZE}" />`,
    iconSize: [PIN_SIZE, PIN_SIZE],
    iconAnchor: [PIN_SIZE / 2, PIN_SIZE],
  });
}

function devicePosition(device: Device): [number, number] | null {
  const latitude = Number(device.latitude);
  const longitude = Number(device.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }
  return [latitude, longitude];
}

function infoColor(): string {
  const probe = document.createElement('span');
  probe.style.color = 'var(--modus-wc-color-highlight-blue)';
  document.body.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value || '#0e9aab';
}

function allMapPositions(
  devices: Device[],
  boundaryPositions: [number, number][],
): [number, number][] {
  const positions: [number, number][] = [];
  devices.forEach((device) => {
    const position = devicePosition(device);
    if (position) {
      positions.push(position);
    }
  });
  return positions.length > 0 ? positions : boundaryPositions;
}

export function ProjectDevicesMap({
  boundaryPositions,
  devices,
  selectedDeviceId,
  onSelectDevice,
}: ProjectDevicesMapProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const boundaryRef = useRef<Polygon | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());
  const devicesKey = devices.map((device) => device.id).join('|');

  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    const map = createMap(host, {
      attributionControl: false,
      zoomControl: true,
    });
    tileLayer(SATELLITE_TILES, { maxZoom: 19 }).addTo(map);
    mapRef.current = map;

    const frame = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(host);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      boundaryRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    if (boundaryRef.current) {
      boundaryRef.current.remove();
      boundaryRef.current = null;
    }

    if (boundaryPositions.length >= 3) {
      const color = infoColor();
      const shape = polygon(boundaryPositions, {
        color,
        fillColor: color,
        fillOpacity: 0.35,
        weight: 1,
      }).addTo(map);
      boundaryRef.current = shape;
    }
  }, [boundaryPositions]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    const nextMarkers = new Map<string, Marker>();

    markersRef.current.forEach((existing, id) => {
      if (!devices.some((device) => device.id === id)) {
        existing.remove();
      }
    });

    devices.forEach((device) => {
      const position = devicePosition(device);
      if (!position) {
        return;
      }

      const markerUrl = deviceMarkerUrl(device.model, deviceReportingState(device));
      const popupLabel = device.approximateLocation.trim()
        ? `${device.name}<br><span class="app-muted">${device.approximateLocation}</span>`
        : device.name;
      const existing = markersRef.current.get(device.id);

      if (existing) {
        existing.setLatLng(position);
        existing.bindPopup(popupLabel);
        nextMarkers.set(device.id, existing);
        return;
      }

      const pin = marker(position, {
        icon: pinIcon(markerUrl, false),
        title: device.name,
      });
      pin.bindPopup(popupLabel);
      pin.on('click', () => onSelectDevice(device.id));
      pin.addTo(map);
      nextMarkers.set(device.id, pin);
    });

    markersRef.current.forEach((existing, id) => {
      if (!nextMarkers.has(id)) {
        existing.remove();
      }
    });
    markersRef.current = nextMarkers;

    const fitPositions = allMapPositions(devices, boundaryPositions);
    if (fitPositions.length === 1) {
      map.setView(fitPositions[0], 16);
    } else if (fitPositions.length > 1) {
      map.fitBounds(latLngBounds(fitPositions), { padding: [56, 56] });
    }

    const frame = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [boundaryPositions, devices, devicesKey, onSelectDevice]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    devices.forEach((device) => {
      const pin = markersRef.current.get(device.id);
      if (!pin) {
        return;
      }

      const selected = device.id === selectedDeviceId;
      const markerUrl = deviceMarkerUrl(device.model, deviceReportingState(device));
      pin.setIcon(pinIcon(markerUrl, selected));
      pin.setZIndexOffset(selected ? 1000 : 0);
    });

    if (!selectedDeviceId) {
      return;
    }

    const selected = devices.find((device) => device.id === selectedDeviceId);
    const position = selected ? devicePosition(selected) : null;
    if (!position) {
      return;
    }

    map.panTo(position, { animate: true });
    const pin = markersRef.current.get(selectedDeviceId);
    pin?.openPopup();
  }, [devices, selectedDeviceId]);

  return (
    <div className="project-devices-map map-canvas" role="region" aria-label="Devices map">
      <div ref={hostRef} className="project-devices-map-canvas" />
    </div>
  );
}