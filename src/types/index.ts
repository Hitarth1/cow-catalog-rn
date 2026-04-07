// Type definitions for the Cow Catalog app

export type CowStatus = 'Active' | 'In Treatment' | 'Deceased';
export type CowSex = 'Male' | 'Female';
export type EventType = 'created' | 'weight_check' | 'treatment' | 'moved' | 'death';

// Cow interface
export interface Cow {
  id: string;
  earTag: string;
  sex: CowSex;
  pen: string;
  status: CowStatus;
  lastEventDate: string;
  weight?: number;
  events: CowEvent[];
  createdAt: string;
  dailyWeightGain?: number;
}

// Event interface
export interface CowEvent {
  id: string;
  type: EventType;
  date: string;
  description: string;
  weight?: number;
  pen?: string;
}

// Filter interface
export interface FilterState {
  status: CowStatus | 'All';
  pen: string;
}