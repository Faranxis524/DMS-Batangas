// ─── Shared constants ────────────────────────────────────────────────────────
// Single source of truth. Import from here everywhere; never duplicate.

export const API_BASE = '';

export const USERS = [
  { label: 'RFU4A-BATS-MC', username: 'RFU4A-BATS-MC', role: 'MC', section: null },
  { label: 'PMSG Lazatin (INVES)', username: 'PMSG Lazatin - INVES', role: 'SECTION', section: 'INVES' },
  { label: 'PEMS Moe (OPN)', username: 'PEMS Moe - OPN', role: 'SECTION', section: 'OPN' },
  { label: 'PMSG Santos (INTEL)', username: 'PMSG Santos - INTEL', role: 'SECTION', section: 'INTEL' },
  { label: 'PSMS Pedernal (ADM)', username: 'PSMS Pedernal - ADM', role: 'SECTION', section: 'ADM' },
  { label: 'PLTCOL Brex (OPN/PCR)', username: 'PLTCOL Brex - OPN/PCR', role: 'SECTION', section: 'OPN/PCR' },
];

export const SECTIONS = ['INVES', 'INTEL', 'ADM', 'OPN', 'OPN/PCR'];

export const SECTION_LABELS = {
  INVES: 'Investigation Section',
  INTEL: 'Intelligence Section',
  ADM: 'Admin Section',
  OPN: 'Operation Section',
  'OPN/PCR': 'PCR Section',
};

export const DEFAULT_FROM = {
  INVES: 'RFU4A',
  OPN: 'RFU4A',
  INTEL: 'RFU4A',
  ADM: 'RFU4A',
  'OPN/PCR': 'RFU4A',
};

export const RECEIVED_BY = {
  INVES: ['PMSG Lazatin'],
  OPN: ['PEMS Moe'],
  INTEL: ['PMSG Santos'],
  ADM: ['PSMS Pedernal'],
  'OPN/PCR': ['PLTCOL Brex'],
};

export const TABLE_COLUMNS = [
  'MC Ctrl No.',
  'Section Ctrl No.',
  'Section',
  'Date Received',
  'Subject',
  'From',
  'Target Date',
  'Received By',
  'Action Taken',
  'Remarks',
  'Concerned Units',
  'Date Sent',
  'Status',
];

export const REPORT_SIGNATORIES = [
  { name: '', position: 'Admin PNCO' },
  { name: '', position: 'Chief, Admin Section' },
  { name: '', position: 'Regional Chief' },
];

export const MC_NAV_ITEMS = [
  'MC Master List',
  ...SECTIONS.map((s) => SECTION_LABELS[s]),
  'Activity Log',
  'User Management',
];

export const VIEWER_NAV_ITEMS = [
  'MC Master List',
  ...SECTIONS.map((s) => SECTION_LABELS[s]),
  'Activity Log',
];

export const INITIAL_RECORD = {
  mcCtrlNo: '',
  sectionCtrlNo: '',
  section: 'INVES',
  dateReceived: '',
  subjectText: '',
  subjectFile: null,
  fromValue: 'RFU4A',
  fromCustom: '',
  fromType: 'DEFAULT',
  targetDateMode: 'DATE',
  targetDate: '',
  receivedBy: '',
  receivedByCustom: '',
  actionTaken: 'DRAFTED',
  actionTakenCustom: '',
  remarksEmail: false,
  remarksViber: false,
  remarksHardCopy: false,
  remarksCustom: false,
  remarksCustomText: '',
  concernedUnits: 'RFU4A',
  concernedUnitsCustom: '',
  dateSentMode: 'DATE',
  dateSent: '',
  status: 'Pending',
};

const FROM_OPTIONS_EXTRA = ['User Input'];

export function getFromOptions(section) {
  return [DEFAULT_FROM[section] || 'RFU4A', ...FROM_OPTIONS_EXTRA];
}

// Parse the section field (may be plain string or JSON array string like '["INVES","INTEL"]')
export function parseSections(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  const t = String(value).trim();
  if (t.startsWith('[')) {
    try { return JSON.parse(t); } catch { return [t]; }
  }
  return t ? [t] : [];
}

// Serialize: single section stays as plain string; multiple become JSON array string
export function serializeSections(arr) {
  if (!arr || arr.length === 0) return null;
  return arr.length === 1 ? arr[0] : JSON.stringify(arr);
}
