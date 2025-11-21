import type { Project, Note } from '../types';

const customers = [
  'Pacific Fire Protection', 'Western Sprinkler Co.', 'Allied Fire Systems',
  'Guardian Safety Inc.', 'FireGuard Solutions', 'Tri-City Sprinklers',
  'Metro Fire Services', 'Valley Protection Systems', 'Coastal Fire Design',
  'Summit Fire Engineering', 'Canyon Fire Co.', 'Desert Fire Protection'
];

const cities = [
  'San Bernardino', 'Riverside', 'Ontario', 'Rancho Cucamonga', 'Fontana',
  'Corona', 'Moreno Valley', 'Redlands', 'Upland', 'Chino', 'Pomona', 'Claremont'
];

const ahjs = [
  'San Bernardino County F.D.', 'Riverside County F.D.', 'Ontario F.D.',
  'Rancho Cucamonga F.D.', 'Fontana F.D.', 'Corona F.D.', 'Cal Fire'
];

const waterAgencies = [
  'Inland Empire Utilities', 'San Bernardino Municipal Water',
  'Riverside Public Utilities', 'Western Municipal Water District',
  'Cucamonga Valley Water District', 'Fontana Water Company'
];

const projectNames = [
  'Maple Ridge Estates', 'Sunset Plaza Commercial', 'Oak Valley Apartments',
  'Highland Business Park', 'Riverside Medical Center', 'Palm Court Condos',
  'Mountain View Elementary', 'Citrus Heights Retail', 'Valley Industrial Complex',
  'Hillside Terrace Homes', 'Downtown Mixed Use', 'Lakeside Commons',
  'Cedar Grove Townhomes', 'Westfield Shopping Center', 'Tech Park Building A',
  'Sunrise Senior Living', 'Harbor View Hotel', 'Central Station Lofts',
  'Parkway Office Tower', 'Meadowbrook Plaza', 'Summit Ridge Villas',
  'Gateway Business Center', 'Fairview Square', 'Heritage Oaks Development',
  'Silverado Ranch', 'Vista Del Sol Apartments', 'Crown Point Retail',
  'Northgate Industrial', 'Eastside Community Center', 'Willow Creek Estates'
];

const states: Project['state'][] = ['Ready for Work', 'In Progress', 'Done', 'Blocked'];
const nfpaStandards: Project['nfpaStandard'][] = ['13', '13D', '13R', '14', '20'];
const projectTypes: Project['projectType'][] = ['House', 'Commercial', 'Industrial', 'Multi-Family', 'Retail'];

function randomDate(start: Date, end: Date): string {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return d.toISOString().split('T')[0];
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateNotes(count: number): Note[] {
  const noteTemplates = [
    'Initial plans received from architect',
    'Awaiting water flow test results',
    'AHJ review comments addressed',
    'Customer requested design revision',
    'Hydraulic calcs completed',
    'Submitted for plan check',
    'Permit approved',
    'Material list sent to contractor',
    'Site visit scheduled',
    'Coordination with electrical needed'
  ];

  const notes: Note[] = [];
  for (let i = 0; i < count; i++) {
    notes.push({
      id: `note-${i}`,
      content: randomElement(noteTemplates),
      timestamp: randomDate(new Date('2024-01-01'), new Date()),
      author: randomElement(['John', 'Sarah', 'Mike', 'Lisa'])
    });
  }
  return notes.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export const mockProjects: Project[] = Array.from({ length: 30 }, (_, i) => {
  const startDate = randomDate(new Date('2023-01-01'), new Date('2024-12-01'));
  const state = randomElement(states);
  const projectNumber = String(7900 + i);

  return {
    id: projectNumber,
    projectNumber,
    projectName: projectNames[i] || `Project ${projectNumber}`,
    customerName: randomElement(customers),
    address: `${1000 + Math.floor(Math.random() * 9000)} ${randomElement(['Main', 'Oak', 'Maple', 'First', 'Second', 'Cedar', 'Pine'])} ${randomElement(['St', 'Ave', 'Blvd', 'Dr', 'Way'])}`,
    city: randomElement(cities),
    ahj: randomElement(ahjs),
    waterAgency: randomElement(waterAgencies),
    startDate,
    endDate: state === 'Done' ? randomDate(new Date(startDate), new Date()) : undefined,
    state,
    stateChangedDate: randomDate(new Date(startDate), new Date()),
    isDelivered: state === 'Done' && Math.random() > 0.3,
    isActive: state !== 'Done',
    nfpaStandard: randomElement(nfpaStandards),
    projectType: randomElement(projectTypes),
    isTI: Math.random() > 0.7,
    hasArch: Math.random() > 0.3,
    hasStruct: Math.random() > 0.5,
    hasElec: Math.random() > 0.4,
    hasMech: Math.random() > 0.5,
    notes: generateNotes(Math.floor(Math.random() * 5) + 1),
    totalHours: Math.floor(Math.random() * 40) + 4
  };
});
