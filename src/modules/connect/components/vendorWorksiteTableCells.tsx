import type { VendorWorksiteRow } from '../../../data/vendorWorksites';

function el(tag: string, className?: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function asVendorRow(row: unknown): VendorWorksiteRow {
  return row as VendorWorksiteRow;
}

function statusModifier(status: VendorWorksiteRow['linkStatus']): string {
  switch (status) {
    case 'Active':
      return 'connect-vendor-link-status--active';
    case 'Inactive':
      return 'connect-vendor-link-status--inactive';
    case 'Revoked':
      return 'connect-vendor-link-status--revoked';
    default:
      return '';
  }
}

export function renderVendorBrand(_value: unknown, row: unknown): HTMLElement {
  const record = asVendorRow(row);
  const wrap = el('div', 'connect-vendor-brand-cell');

  if (record.vendorId === 'visionlink') {
    const brand = el('span', 'connect-vendor-brand connect-vendor-brand--visionlink');
    brand.append(el('span', 'connect-vendor-brand-visionlink-text', 'VISIO'));
    const accent = el('span', 'connect-vendor-brand-visionlink-accent', 'N');
    brand.append(accent);
    brand.append(el('span', 'connect-vendor-brand-visionlink-text', 'LINK'));
    wrap.append(brand);
    return wrap;
  }

  const link = document.createElement('button');
  link.type = 'button';
  link.className = 'connect-vendor-brand connect-vendor-brand--sitelink';
  link.textContent = 'Sitelink3D';
  wrap.append(link);
  return wrap;
}

export function renderVendorLinkStatus(_value: unknown, row: unknown): HTMLElement {
  const record = asVendorRow(row);
  const wrap = el('div', `connect-vendor-link-status ${statusModifier(record.linkStatus)}`);
  const icon = document.createElement('modus-wc-icon');
  icon.setAttribute('name', 'link');
  icon.setAttribute('decorative', '');
  icon.setAttribute('size', 'sm');
  wrap.append(icon);
  wrap.append(el('span', 'connect-vendor-link-status-label', record.linkStatus));
  return wrap;
}

export function renderVendorRowActions(): HTMLElement {
  const button = document.createElement('modus-wc-button');
  button.setAttribute('aria-label', 'Row actions');
  button.setAttribute('color', 'tertiary');
  button.setAttribute('shape', 'square');
  button.setAttribute('size', 'sm');
  button.setAttribute('variant', 'borderless');

  const icon = document.createElement('modus-wc-icon');
  icon.setAttribute('name', 'more_vertical');
  icon.setAttribute('decorative', '');
  icon.setAttribute('size', 'sm');
  button.append(icon);
  return button;
}