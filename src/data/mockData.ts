// Mock data for development
import {Cow} from '../types';

export const MOCK_COWS: Cow[] = [
  {
    id: '1',
    earTag: 'TAG-001',
    sex: 'Female',
    pen: 'Pen A',
    status: 'Active',
    weight: 480,
    dailyWeightGain: 0.9,
    createdAt: '2024-10-01T08:00:00.000Z',
    lastEventDate: '2025-03-20T09:00:00.000Z',
    events: [
      {
        id: 'e1',
        type: 'created',
        date: '2024-10-01T08:00:00.000Z',
        description: 'Cow registered in system',
        weight: 310,
      },
      {
        id: 'e2',
        type: 'weight_check',
        date: '2025-03-20T09:00:00.000Z',
        description: 'Routine weight check',
        weight: 480,
      },
    ],
  },
  {
    id: '2',
    earTag: 'TAG-002',
    sex: 'Male',
    pen: 'Pen B',
    status: 'In Treatment',
    weight: 560,
    dailyWeightGain: 0.4,
    createdAt: '2024-08-15T08:00:00.000Z',
    lastEventDate: '2025-03-28T14:00:00.000Z',
    events: [
      {
        id: 'e3',
        type: 'created',
        date: '2024-08-15T08:00:00.000Z',
        description: 'Cow registered in system',
        weight: 390,
      },
      {
        id: 'e4',
        type: 'treatment',
        date: '2025-03-28T14:00:00.000Z',
        description: 'Respiratory infection — antibiotics administered',
      },
    ],
  },
];
