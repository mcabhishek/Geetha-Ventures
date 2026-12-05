export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  location: string;
  style: string;
  area_sqft: number;
  description: string;
  full_story: string;
  cover_image: string;
  before_image: string;
  after_image: string;
  gallery_images: string[];
  materials_used: string[];
  featured: boolean;
  created_at: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  display_order: number;
}

export interface Testimonial {
  id: number;
  client_name: string;
  location: string;
  category: string;
  quote: string;
  project_image: string;
  published: boolean;
  created_at: string;
}

export interface Enquiry {
  id: number;
  reference_code?: string;
  property_type: string;
  property_size: string;
  spaces: string;
  style: string;
  budget: string;
  city: string;
  area: string;
  full_name: string;
  phone: string;
  email: string;
  preferred_contact?: string;
  notes: string;
  source: string;
  status:
    | 'New'
    | 'Contacted'
    | 'Consultation Scheduled'
    | 'In Progress'
    | 'Completed'
    | 'Closed';
  created_at: string;
  updated_at: string;
}

export interface HotspotInfo {
  id: string;
  title: string;
  material: string;
  finish: string;
  description: string;
  dimensions?: string;
  position: [number, number, number];
}

export type KitchenLayout = 'L-Shaped' | 'U-Shaped' | 'Island' | 'Parallel';

export interface KitchenFinish {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  roughness: number;
  metalness: number;
  counterColor: string;
  counterRoughness: number;
  grain?: boolean;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  finishType: string;
  origin: string;
  applications: string[];
  durability: string;
  maintenance: string;
  swatchColor: string;
  swatchSecondary: string;
  pattern: 'wood' | 'stone' | 'matte' | 'metallic' | 'fabric' | 'glass';
  description: string;
}

export type DollhouseRoomId =
  | 'room_living'
  | 'room_kitchen'
  | 'room_master'
  | 'room_bedroom_02'
  | 'room_bedroom_03'
  | 'room_dining'
  | 'room_bathroom_01'
  | 'room_bathroom_02'
  | 'room_balcony'
  | 'room_passage';

export interface DollhouseConfig {
  kitchenFinish: 'walnut' | 'oak' | 'matte-ivory' | 'graphite' | 'sage';
  countertop: 'calacatta' | 'travertine' | 'black-granite' | 'taj-quartz';
  wardrobeFinish: 'walnut' | 'oak' | 'fluted-glass' | 'matte-cream';
  flooring: 'travertine' | 'marble' | 'wooden' | 'granite' | 'porcelain';
  wallFinish: 'ivory-plaster' | 'wood-cladding' | 'natural-stone' | 'warm-greige';
  sofaColor: 'ivory' | 'sand' | 'charcoal' | 'sage';
}

