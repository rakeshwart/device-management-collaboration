import baseStationIcon from '../../assets/custom-icons/basestation-blue.svg';
import drillingIcon from '../../assets/custom-icons/drilling_blue.svg';
import earthworksIcon from '../../assets/custom-icons/ec520-blue.svg';
import compactorIcon from '../../assets/custom-icons/compactor-blue 1.svg';
import dozerIcon from '../../assets/custom-icons/dozer-blue.svg';
import excavatorIcon from '../../assets/custom-icons/excavator_blue.svg';
import graderIcon from '../../assets/custom-icons/grader-blue.svg';
import roverIcon from '../../assets/custom-icons/rover_blue.svg';
import tabletIcon from '../../assets/custom-icons/tablet_blue.svg';
import controllerIcon from '../../assets/custom-icons/tsc3-blue.svg';
import type { DeviceCategory } from '../../data/devices';

const MODEL_ICONS: Record<string, string> = {
  Alloy: baseStationIcon,
  'BX992-X': roverIcon,
  CB430: graderIcon,
  CB450: graderIcon,
  CB460: graderIcon,
  CD700: graderIcon,
  EC520: earthworksIcon,
  'EC520-W': earthworksIcon,
  'CAT-12H': graderIcon,
  'CAT-160M3': graderIcon,
  'CAT-312C-GS520': excavatorIcon,
  'CAT-320-07': excavatorIcon,
  'CAT-320-GS520': excavatorIcon,
  'CAT-323F': excavatorIcon,
  'CAT-CS533E': compactorIcon,
  'CAT-D5-LGP': dozerIcon,
  'CAT-D5M': dozerIcon,
  'CTCT-Ranger5': tabletIcon,
  EM: tabletIcon,
  Mobile: tabletIcon,
  R12i: roverIcon,
  R750: baseStationIcon,
  'R750-2': baseStationIcon,
  R780: roverIcon,
  'R780-2': roverIcon,
  R980: roverIcon,
  Tablet: tabletIcon,
  TSC3: controllerIcon,
  TSC5: controllerIcon,
  TSC7: controllerIcon,
  VERSO: drillingIcon,
};

const CATEGORY_ICONS: Record<DeviceCategory, string> = {
  'Additional GNSS and surveying equipment': roverIcon,
  'Data collectors': tabletIcon,
  'GNSS receivers and smart antennas': roverIcon,
  Groundworks: drillingIcon,
  'Machine control': excavatorIcon,
};

export function projectDeviceEquipmentIcon(model: string, category: DeviceCategory): string {
  return MODEL_ICONS[model] ?? CATEGORY_ICONS[category];
}