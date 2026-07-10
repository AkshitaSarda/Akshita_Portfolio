/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Milestone {
  id: string;
  year: string;
  title: string;
  institution: string;
  description: string;
  skills: string[];
  type: 'education' | 'professional' | 'tech';
}

export interface SkillDetails {
  name: string;
  category: 'database' | 'os-shell' | 'programming' | 'operations' | 'web';
  level: number; // 0 to 100
  description: string;
  experience: string;
  useCase: string;
}

export interface ProjectDetails {
  id: string;
  title: string;
  category: string;
  description: string;
  role: string;
  impact: string;
  technologies: string[];
  metrics?: string;
  details: string[];
}

export interface AchievementDetails {
  id: string;
  title: string;
  award: string;
  organization: string;
  year: string;
  description: string;
  impact: string;
}
