import type { ReactNode } from 'react';

// Discriminated union for different card types in the Product section
export type IdeaCardData = GeneratorCardData | ImageGeneratorCardData | VideoGeneratorCardData | GroundedGeneratorCardData;

export interface ImageGeneratorCardData {
  id: string;
  type: 'image'; // Discriminating property
  title: string;
  description: string;
  buttonText: string;
  placeholder: string;
}

export interface VideoGeneratorCardData {
    id: string;
    type: 'video';
    title: string;
    description: string;
    buttonText: string;
    placeholder: string;
}

export interface GroundedGeneratorCardData {
    id: string;
    type: 'grounded_generator',
    title: string;
    description: string;
    buttonText: string;
    placeholder: string;
}

export interface GeneratorCardData {
  id:string;
  type: 'generator'; // Discriminating property
  title: string;
  description: string;
  buttonText: string;
  prompt: string;
}

export interface ComposerCardData {
  id: string;
  title: 'Instagram' | 'TikTok' | 'X (Twitter)' | 'Facebook' | 'YouTube';
  description: string;
  generateButtonText: string;
  postButtonText: string;
  scheduleButtonText: string;
  postUrl: string;
}

export interface ScheduledPost {
  id:string;
  platform: 'Instagram' | 'TikTok' | 'X (Twitter)' | 'Facebook' | 'YouTube';
  content: string;
  scheduledAt: string; // ISO Date String
  publishedAt?: string; // ISO Date String
  status: 'scheduled' | 'publishing' | 'published';
}

// --- AUTH & TEAM TYPES ---

export enum UserRole {
  OWNER = 'Owner',
  MANAGER = 'Manager',
  CREW = 'Crew',
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatarUrl?: string;
}


// --- SIMULATED BACKEND & BUSINESS OS TYPES ---

export interface Sale {
    id: string;
    product: string;
    amount: number;
    timestamp: string; // ISO Date String
    customerId: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    stock: number;
    threshold: number; // Low stock warning threshold
}

export interface Customer {
    id: string;
    name: string;
    phone: string;
    lastSeen: string; // ISO Date String
    totalSpent: number;
}

export interface Invoice {
    id: string;
    customerName: string;
    date: string; // ISO Date String
    amount: number;
    status: 'paid' | 'pending' | 'overdue';
}

export interface ExpenseItem {
    id: string;
    date: string; // YYYY-MM-DD string
    category: string;
    description: string;
    amount: number;
    imageUrl?: string;
}


export interface Financials {
    totalRevenue: number;
    cogs: number;
    expenses: number; // fixed expenses
    variableExpenses: number; // scanned expenses
    profit: number;
    goal: number;
}

// --- PROJECT C.R.E.W. TYPES ---
export interface ProjectTask {
    id: string;
    text: string;
    completed: boolean;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    status: 'Perancangan' | 'Dalam Perlaksanaan' | 'Selesai';
    tasks: ProjectTask[];
}

export interface RoadmapPhase {
    id: string;
    title: string;
    status: 'Complete' | 'In Progress' | 'Planned';
    weeks: number;
    tasks: string[];
}

export interface TrainingScenario {
    id: string;
    title: string;
    description: string;
    systemPrompt: string;
}
