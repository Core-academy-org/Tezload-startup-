export type AppViewMode = 'showcase' | 'user' | 'driver' | 'dual' | 'admin' | 'architecture';

export type AdminTab = 'overview' | 'cms' | 'pricing' | 'fleet' | 'drivers' | 'orders' | 'financials';

export type UserTab = 'book' | 'active' | 'history' | 'profile';

export type DriverTab = 'radar' | 'active' | 'wallet' | 'documents';

export interface AppConfig {
  appName: string;
  slogan: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl: string;
  supportPhone: string;
  supportEmail: string;
  currency: string;
  aboutUsText: string;
  termsOfServiceText: string;
  serverDrivenBannerUrl: string;
  enableLoaderService: boolean;
  enableScheduledOrders: boolean;
  enableIntercityRoutes: boolean;
  enablePayme: boolean;
  enableClick: boolean;
  updatedAt: string;
}

export interface VehicleTypeConfig {
  id: string;
  name: string;
  category: 'mini' | 'medium' | 'heavy';
  capacityKg: number;
  volumeM3: number;
  dimensions: string; // e.g. "2.2m x 1.4m x 1.3m"
  baseFare: number;
  perKmRate: number;
  iconName: string;
  popularFor: string;
  image: string;
}

export interface PricingSettings {
  rushHourMultiplier: number;
  loaderFeePerPerson: number;
  floorStairsFee: number;
  nightRateMultiplier: number;
  platformCommissionPercent: number;
  cancellationFee: number;
  minimumFare: number;
}

export interface DriverProfile {
  id: string;
  fullName: string;
  phone: string;
  avatar: string;
  vehicleId: string;
  vehicleType: string;
  plateNumber: string;
  rating: number;
  totalTrips: number;
  acceptanceRate: number;
  isOnline: boolean;
  currentStatus: 'idle' | 'en_route_pickup' | 'loading' | 'in_transit' | 'unloading' | 'offline';
  lat: number;
  lng: number;
  heading: number;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  documents: {
    driversLicense: string;
    techPassport: string;
    insurance: string;
    verifiedAt?: string;
  };
  walletBalance: number;
  todayEarnings: number;
}

export type OrderStatus = 
  | 'created' 
  | 'searching_driver' 
  | 'driver_assigned' 
  | 'arrived_pickup' 
  | 'cargo_loaded' 
  | 'in_transit' 
  | 'arrived_dropoff' 
  | 'completed' 
  | 'cancelled';

export interface LocationPoint {
  address: string;
  landmark?: string;
  lat: number;
  lng: number;
  contactName?: string;
  contactPhone?: string;
}

export interface OrderItem {
  id: string;
  category: 'furniture' | 'appliances' | 'construction' | 'boxes' | 'commercial' | 'fragile';
  description: string;
  weightKg: number;
  volumeM3: number;
  needsPacking: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  userPhone: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  driverPlate?: string;
  driverAvatar?: string;
  driverRating?: number;
  vehicleTypeId: string;
  vehicleTypeName: string;
  pickup: LocationPoint;
  dropoff: LocationPoint;
  cargo: OrderItem;
  loadersCount: number;
  floorPickup: number;
  floorDropoff: number;
  distanceKm: number;
  estimatedMinutes: number;
  pricing: {
    baseFare: number;
    distanceFee: number;
    loaderFee: number;
    stairsFee: number;
    rushMultiplier: number;
    totalAmount: number;
    platformCommission: number;
    driverEarnings: number;
  };
  paymentMethod: 'click' | 'payme' | 'cash' | 'corporate';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  status: OrderStatus;
  createdAt: string;
  completedAt?: string;
  userRating?: number;
  userComment?: string;
}

export interface FinancialTransaction {
  id: string;
  orderId: string;
  type: 'order_payment' | 'commission_deduction' | 'driver_payout' | 'topup';
  amount: number;
  method: 'click' | 'payme' | 'bank_transfer' | 'cash';
  status: 'successful' | 'pending' | 'failed';
  timestamp: string;
  referenceId: string;
  partyName: string;
}
