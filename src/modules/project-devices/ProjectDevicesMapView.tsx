import type { Device } from '../../data/devices';
import { ProjectDevicesMap } from './ProjectDevicesMap';

type ProjectDevicesMapViewProps = {
  boundaryPositions: [number, number][];
  devices: Device[];
  selectedDeviceId: string | null;
  onSelectDevice: (deviceId: string) => void;
};

export function ProjectDevicesMapView(props: ProjectDevicesMapViewProps) {
  return (
    <div className="project-devices-map-stage map-stage">
      <ProjectDevicesMap {...props} />
    </div>
  );
}