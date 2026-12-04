import { ConnectProjectsPage } from '../../connect/pages/ProjectsPage';

export function worksManagerDevicesPath(projectId: string): string {
  return `/worksmanager/projects/${projectId}/data`;
}

export function WorksManagerProjectsPage() {
  return <ConnectProjectsPage product="worksmanager" />;
}