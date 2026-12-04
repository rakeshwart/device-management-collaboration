export type VendorWorksiteLinkStatus = 'Active' | 'Inactive' | 'Revoked';

export type VendorBrandId = 'sitelink3d' | 'visionlink';

export type VendorWorksiteRow = {
  id: string;
  vendorId: VendorBrandId;
  linkStatus: VendorWorksiteLinkStatus;
  linkCreated: string;
  description: string;
  createdBy: string;
};

/** Vendor worksite links — Mixed Fleet Settings (Figma WM Mixed Fleet Support ISO, node 3982:51535). */
export const VENDOR_WORKSITE_ROWS: VendorWorksiteRow[] = [
  {
    id: 'vw-1',
    vendorId: 'sitelink3d',
    linkStatus: 'Active',
    linkCreated: 'February 02, 2025',
    description: 'description goes here',
    createdBy: 'Rakeshwar T',
  },
  {
    id: 'vw-2',
    vendorId: 'sitelink3d',
    linkStatus: 'Active',
    linkCreated: 'January 15, 2025',
    description: 'description goes here',
    createdBy: 'Rakeshwar T',
  },
  {
    id: 'vw-3',
    vendorId: 'visionlink',
    linkStatus: 'Active',
    linkCreated: 'November 19, 2024',
    description: 'description goes here',
    createdBy: 'Vasundhara Sridharan',
  },
  {
    id: 'vw-4',
    vendorId: 'visionlink',
    linkStatus: 'Inactive',
    linkCreated: 'November 08, 2024',
    description: 'description goes here',
    createdBy: 'Vasundhara Sridharan',
  },
  {
    id: 'vw-5',
    vendorId: 'sitelink3d',
    linkStatus: 'Revoked',
    linkCreated: 'August 14, 2024',
    description: 'description goes here',
    createdBy: 'Rakeshwar T',
  },
];