import { ModusWcButton, ModusWcIcon } from '@trimble-oss/moduswebcomponents-react';

const TOOLS = [
  { id: 'models', label: 'Models and project data', icon: 'folder_project', active: true },
  { id: 'layers', label: 'Layers', icon: 'layer' },
  { id: 'todos', label: 'Todos', icon: 'check_circle' },
  { id: 'topics', label: 'Topics', icon: 'chat' },
  { id: 'measure-1', label: 'Measurements', icon: 'pin_straight' },
  { id: 'measure-2', label: 'Measurements', icon: 'pin_straight' },
  { id: 'measure-3', label: 'Measurements', icon: 'pin_straight' },
] as const;

export function Viewer3dLeftToolbar() {
  return (
    <div className="viewer3d-left-toolbar" aria-label="Viewer tools">
      {TOOLS.map((tool) => (
        <ModusWcButton
          key={tool.id}
          aria-label={tool.label}
          aria-pressed={tool.active ? 'true' : 'false'}
          color="tertiary"
          customClass={tool.active ? 'viewer3d-tool--active' : undefined}
          shape="square"
          size="sm"
          variant="borderless"
        >
          <ModusWcIcon decorative name={tool.icon} size="sm" />
        </ModusWcButton>
      ))}
    </div>
  );
}