export type PersonaType = 'sara' | 'arman';

export type ShoppingCategoryKey = 'furniture' | 'lighting' | 'decorative' | 'flooring' | 'wall_paint';
export type RoomTypeKey = 'living_room' | 'open_plan' | 'bedroom' | 'kitchen' | 'office';
export type ProjectStatusKey = 'briefing_pending' | 'ai_processing' | 'ready_for_review' | 'completed';

export const SHOPPING_CATEGORY_LABELS: Record<ShoppingCategoryKey, string> = {
  furniture: 'مبلمان',
  lighting: 'روشنایی',
  decorative: 'دکوراتیو',
  flooring: 'پوشش کف',
  wall_paint: 'رنگ دیوار',
};

export const ROOM_TYPE_LABELS: Record<RoomTypeKey, string> = {
  living_room: 'پذیرایی و نشیمن',
  open_plan: 'پذیرایی و نشیمن (Open Plan)',
  bedroom: 'اتاق خواب مستر',
  kitchen: 'آشپزخانه مدرن',
  office: 'دفتر کار خانگی',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatusKey, string> = {
  briefing_pending: 'در انتظار تکمیل بریف',
  ai_processing: 'درحال تحلیل هوش مصنوعی',
  ready_for_review: 'آماده بازبینی و تفاهم',
  completed: 'تکمیل و تایید شده',
};

export interface ShoppingItem {
  id: string;
  name: string;
  category: ShoppingCategoryKey;
  priceToman: number;
  store: string;
  url?: string;
  purchased: boolean;
}

export interface ColorPalette {
  primaryName: string;
  primaryHex: string;
  secondaryName: string;
  secondaryHex: string;
  accentName: string;
  accentHex: string;
  neutralName: string;
  neutralHex: string;
}

export interface Project {
  id: string;
  title: string;
  clientName: string;
  roomType: RoomTypeKey;
  areaSqm: number;
  partner1Name: string;
  partner1Style: string;
  partner2Name: string;
  partner2Style: string;
  conflictScore: number;
  status: ProjectStatusKey;
  createdAt: string;
  updatedAt: string;
  renderImages: string[];
  floorPlanUrl: string;
  colorPalette: ColorPalette;
  shoppingList: ShoppingItem[];
  aiRecommendations: string[];
  ownerId: string;
}

export interface BriefingData {
  id: string;
  projectId: string;
  roomType: RoomTypeKey;
  priorities: string[];
  budgetRange: string;
  lightingPreference: string;
  floorPlanUrl: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  period: string;
  popular?: boolean;
  features: string[];
  description: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  personaType: PersonaType;
  plan: string;
  avatarUrl: string;
}
