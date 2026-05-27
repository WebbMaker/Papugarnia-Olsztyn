/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BirdSpecies {
  id: string;
  name: string;
  latinName: string;
  description: string;
  size: "Small" | "Medium" | "Large";
  origin: string;
  colorPalette: string[];
}

export interface RuleCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlightText: string;
}

export interface OperatingHour {
  day: string;
  hours: string;
  status: string;
}
