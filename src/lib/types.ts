export type BuildingType =
  | 'nha-pho'
  | 'nha-cap-4'
  | 'nha-gac-lung'
  | 'nha-ong'
  | 'biet-thu'
  | 'nha-vuon'
  | 'nha-nghi-duong'
  | 'nha-ket-hop-kinh-doanh'
  | 'nha-ket-hop-van-phong'
  | 'van-phong'
  | 'truong-hoc'
  | 'cong-trinh-cong-cong'
  | 'nha-xuong'
  | 'khac';

export type LandShape =
  | 'chu-nhat'
  | 'vuong'
  | 'chu-l'
  | 'thang'
  | 'meo'
  | 'tu-do';

export interface SiteInfo {
  name: string;
  location: string;
  width: number;
  length: number;
  area: number;
  shape: LandShape;
  frontages: number;
  roadWidth: number;
  orientation: string;
  terrain: 'bang-phang' | 'doc';
  notes: string;
}

export interface BuildingInfo {
  type: BuildingType;
  floors: number;
  hasBasement: boolean;
  hasMezzanine: boolean;
  floorHeight: number;
  desiredBuiltArea: number;
  desiredFloorArea: number;
  style: string;
  budget: string;
  specialRequirements: string;
}

export interface RoomRequest {
  id: string;
  category: string;
  name: string;
  quantity: number;
  desiredArea?: number;
  notes?: string;
}

export interface Room {
  id: string;
  name: string;
  floor: number;
  length: number;
  width: number;
  area: number;
  x: number;
  y: number;
  function: string;
  furniture: string[];
  doors: string[];
  windows: string[];
  notes?: string;
}

export interface FloorPlan {
  floor: number;
  width: number;
  length: number;
  rooms: Room[];
  circulation: { type: string; area: number }[];
  totalArea: number;
}

export interface DesignOption {
  id: string;
  name: string;
  priority: 'cong-nang' | 'thong-thoang' | 'linh-hoat';
  description: string;
  pros: string[];
  cons: string[];
  floors: FloorPlan[];
  totalBuiltArea: number;
  totalFloorArea: number;
  efficiency: number;
}

export interface ValidationItem {
  category: string;
  result: string;
  status: 'dat' | 'can-xem-xet' | 'khong-dat' | 'chua-du-du-lieu';
  issues: string[];
  suggestions: string[];
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  site: SiteInfo;
  building: BuildingInfo;
  rooms: RoomRequest[];
  freeText: string;
  options: DesignOption[];
  selectedOptionId?: string;
  validation?: ValidationItem[];
  prompts?: Record<string, string>;
  images?: Record<string, string>;
  history: { timestamp: string; action: string; data?: any }[];
}
