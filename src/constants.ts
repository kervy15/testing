import { Program, Testimonial, Facility, TourStop } from './types';

export const COLORS = {
  blue: '#0047AB',
  yellow: '#FFD700',
  white: '#FFFFFF',
  gray: '#F3F4F6',
};

export const PROGRAMS: Program[] = [
  {
    id: 'stem',
    level: 'SHS',
    title: 'STEM (Science, Technology, Engineering, and Mathematics)',
    description: 'Designed for students who wish to pursue careers in natural sciences, technology, and engineering.',
    icon: 'Beaker',
    careers: ['Engineer', 'Scientist', 'Data Analyst'],
  },
  {
    id: 'ict',
    level: 'SHS',
    title: 'ICT - Mobile App & Web Development',
    description: 'Master the arts of coding and building digital solutions for the future.',
    icon: 'Smartphone',
    careers: ['Web Developer', 'Mobile App Dev', 'Software Engineer'],
  },
  {
    id: 'cs',
    level: 'College',
    title: 'BS in Computer Science',
    description: 'Advanced computing, algorithms, and software design to lead the tech industry.',
    icon: 'Code',
    careers: ['AI Researcher', 'Systems Architect', 'Security Analyst'],
  },
  {
    id: 'hm',
    level: 'College',
    title: 'BS in Hospitality Management',
    description: 'World-class training for the booming hospitality and tourism landscape.',
    icon: 'Hotel',
    careers: ['Hotel Manager', 'Tourism Executive', 'Event Planner'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah J.',
    program: 'BS Computer Science',
    text: 'STI Muñoz gave me the hands-on experience I needed to land my first job at a top tech firm.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: '2',
    name: 'Mark R.',
    program: 'SHS - ICT',
    text: 'The facilities here are amazing! The local competitions taught me how to work under pressure.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
];

export const FACILITIES: Facility[] = [
  {
    id: 'lab1',
    name: 'Advanced Computer Laboratory',
    description: 'Equipped with the latest hardware and software for high-end computing.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'kitchen',
    name: 'Culinary Arts Kitchen',
    description: 'Industry-standard kitchen for HM and Culinary students.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
  },
];

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'lobby',
    name: 'Main Lobby',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    description: 'Welcome to the heart of STI Muñoz-EDSA. Start your journey here!',
    hotspots: [
      { x: 70, y: 50, label: 'Go to Library', targetId: 'library' },
      { x: 30, y: 60, label: 'Go to Labs', targetId: 'labs' },
    ],
  },
  {
    id: 'library',
    name: 'Modern Library',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1200',
    description: 'A quiet place for research and study, featuring both physical and digital resources.',
    hotspots: [
      { x: 50, y: 80, label: 'Back to Lobby', targetId: 'lobby' },
    ],
  },
  {
    id: 'labs',
    name: 'IT Laboratories',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200',
    description: 'Where theory meets practice. All our labs are fully air-conditioned and high-spec.',
    hotspots: [
      { x: 50, y: 80, label: 'Back to Lobby', targetId: 'lobby' },
    ],
  },
];
