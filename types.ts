// Added React import to resolve the "Cannot find namespace 'React'" error for React.ReactNode usage
import React from 'react';

export interface PropertyFeature {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export interface Amenity {
  name: string;
  description: string;
}

export interface Testimonial {
  name: string;
  text: string;
  role: string;
}