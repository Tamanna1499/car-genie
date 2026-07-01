export interface CarsDataset {
  metadata: DatasetMetadata;
  cars: Car[];
  reviews: Review[];
  personas: Persona[];
}

export interface DatasetMetadata {
  name: string;
  description: string;
  total_cars: number;
  total_reviews: number;
  total_personas: number;
  currency: string;
  price_unit: string;
}

export interface Car {
  car_id: string;
  make: string;
  model: string;
  variant: string;
  variant_tier: string;
  body_type: string;
  segment: string;
  fuel_type: string;
  transmission: string;
  price_lakh_inr: number;
  ex_showroom_price_inr: number;
  mileage_kmpl: number | null;
  range_km: number | null;
  battery_capacity_kwh: number | null;
  engine_cc: number | null;
  power_bhp: number;
  torque_nm: number;
  seating_capacity: number;
  boot_space_litres: number;
  fuel_tank_capacity_litres: number | null;
  ground_clearance_mm: number;
  global_ncap_safety_rating: number;
  airbags: number;
  abs: boolean;
  esc: boolean;
  sunroof: boolean;
  led_headlamps: boolean;
  touchscreen_infotainment_inches: number | null;
  wireless_charging: boolean;
  cruise_control: boolean;
  rear_camera: boolean;
  color: string;
  launch_year: number;
  manufacturer_country: string;
  reliability_score: number;
  avg_service_cost_index: string;
  warranty_years: number;
  in_stock: boolean;
}

export interface Review {
  review_id: string;
  make: string;
  model: string;
  rating: number;
  review_text: string;
  reviewer_city: string;
  ownership_duration_months: number;
  verified_purchase: boolean;
}

export interface Persona {
  persona_id: string;
  name: string;
  budget_max_lakh: number;
  priorities: string[];
  preferred_body_types: string[];
  preferred_seating: number;
}
