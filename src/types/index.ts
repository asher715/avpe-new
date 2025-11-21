export interface Note {
  id: string;
  content: string;
  timestamp: string;
  author: string;
}

export interface Project {
  id: string;
  projectNumber: string;
  projectName: string;
  customerName: string;
  address: string;
  city: string;
  ahj: string;
  waterAgency: string;
  startDate: string;
  endDate?: string;
  state: 'Ready for Work' | 'In Progress' | 'Done' | 'Blocked';
  stateChangedDate: string;
  isDelivered: boolean;
  isActive: boolean;
  nfpaStandard: '13' | '13D' | '13R' | '14' | '20';
  projectType: 'House' | 'Commercial' | 'Industrial' | 'Multi-Family' | 'Retail';
  isTI: boolean;
  hasArch: boolean;
  hasStruct: boolean;
  hasElec: boolean;
  hasMech: boolean;
  notes: Note[];
  totalHours: number;
}
