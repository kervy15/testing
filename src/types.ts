export interface Program {
  id: string;
  level: 'SHS' | 'College';
  title: string;
  description: string;
  icon: string;
  careers: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  program: string;
  text: string;
  image: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface TourStop {
  id: string;
  name: string;
  image: string;
  description: string;
  hotspots: {
    x: number;
    y: number;
    label: string;
    targetId: string;
  }[];
}
