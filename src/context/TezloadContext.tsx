import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { 
  AppViewMode, 
  AdminTab, 
  UserTab, 
  DriverTab, 
  AppConfig, 
  VehicleTypeConfig, 
  PricingSettings, 
  DriverProfile, 
  Order, 
  OrderStatus, 
  FinancialTransaction,
  LocationPoint,
  OrderItem 
} from '../types';
import { 
  initialAppConfig, 
  defaultVehicles, 
  defaultPricingSettings, 
  defaultDrivers, 
  initialOrders, 
  initialTransactions 
} from '../data/mockData';

interface TezloadContextType {
  // Navigation & View Modes
  viewMode: AppViewMode;
  setViewMode: (mode: AppViewMode) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  userTab: UserTab;
  setUserTab: (tab: UserTab) => void;
  driverTab: DriverTab;
  setDriverTab: (tab: DriverTab) => void;

  // Server-Driven UI & Dynamic Branding
  appConfig: AppConfig;
  updateAppConfig: (updates: Partial<AppConfig>) => void;
  resetAppConfig: () => void;

  // Pricing Engine
  vehicles: VehicleTypeConfig[];
  pricingSettings: PricingSettings;
  updateVehicle: (id: string, updates: Partial<VehicleTypeConfig>) => void;
  updatePricingSettings: (updates: Partial<PricingSettings>) => void;
  calculateEstimate: (
    vehicleId: string, 
    distanceKm: number, 
    loadersCount: number, 
    floorPickup: number, 
    floorDropoff: number, 
    isRushHour?: boolean
  ) => {
    baseFare: number;
    distanceFee: number;
    loaderFee: number;
    stairsFee: number;
    rushMultiplier: number;
    totalAmount: number;
    platformCommission: number;
    driverEarnings: number;
  };

  // Drivers & Live Fleet
  drivers: DriverProfile[];
  currentDriver: DriverProfile;
  setCurrentDriverId: (id: string) => void;
  toggleDriverOnline: (driverId: string) => void;
  verifyDriverKYC: (driverId: string, status: 'verified' | 'rejected') => void;
  updateDriverLocation: (driverId: string, lat: number, lng: number, heading?: number) => void;

  // Orders
  orders: Order[];
  activeUserOrder: Order | null;
  activeDriverOrder: Order | null;
  incomingOrderAlert: Order | null;
  createOrder: (data: {
    vehicleTypeId: string;
    pickup: LocationPoint;
    dropoff: LocationPoint;
    cargo: OrderItem;
    loadersCount: number;
    floorPickup: number;
    floorDropoff: number;
    distanceKm: number;
    estimatedMinutes: number;
    paymentMethod: 'click' | 'payme' | 'cash' | 'corporate';
    userName?: string;
    userPhone?: string;
  }) => Promise<Order>;
  acceptOrder: (orderId: string, driverId: string) => void;
  rejectIncomingOrder: () => void;
  advanceOrderStatus: (orderId: string, targetStatus?: OrderStatus) => void;
  cancelOrder: (orderId: string, reason?: string) => void;
  rateOrder: (orderId: string, rating: number, comment?: string) => void;

  // Transactions & Ledger
  transactions: FinancialTransaction[];
  requestDriverPayout: (driverId: string, amount: number) => void;

  // Live GPS simulation control
  isSimulationRunning: boolean;
  setIsSimulationRunning: (running: boolean) => void;
}

const TezloadContext = createContext<TezloadContextType | undefined>(undefined);

export const TezloadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State
  const [viewMode, setViewMode] = useState<AppViewMode>('showcase');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const [userTab, setUserTab] = useState<UserTab>('book');
  const [driverTab, setDriverTab] = useState<DriverTab>('radar');

  // App Config & Dynamic Branding
  const [appConfig, setAppConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('tezload_app_config');
    return saved ? JSON.parse(saved) : initialAppConfig;
  });

  // Dynamic Pricing & Vehicles
  const [vehicles, setVehicles] = useState<VehicleTypeConfig[]>(() => {
    const saved = localStorage.getItem('tezload_vehicles');
    return saved ? JSON.parse(saved) : defaultVehicles;
  });

  const [pricingSettings, setPricingSettings] = useState<PricingSettings>(() => {
    const saved = localStorage.getItem('tezload_pricing');
    return saved ? JSON.parse(saved) : defaultPricingSettings;
  });

  // Drivers
  const [drivers, setDrivers] = useState<DriverProfile[]>(() => {
    const saved = localStorage.getItem('tezload_drivers');
    return saved ? JSON.parse(saved) : defaultDrivers;
  });

  const [currentDriverId, setCurrentDriverId] = useState<string>('drv-101');

  // Orders & Alerts
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('tezload_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [incomingOrderAlert, setIncomingOrderAlert] = useState<Order | null>(null);
  const [transactions, setTransactions] = useState<FinancialTransaction[]>(() => {
    const saved = localStorage.getItem('tezload_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [isSimulationRunning, setIsSimulationRunning] = useState<boolean>(true);

  // Sync Dynamic Branding CSS Variables into Document Root (Server-Driven UI Effect)
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', appConfig.primaryColor);
    root.style.setProperty('--brand-secondary', appConfig.secondaryColor);
    root.style.setProperty('--brand-accent', appConfig.accentColor);
    localStorage.setItem('tezload_app_config', JSON.stringify(appConfig));
  }, [appConfig]);

  useEffect(() => {
    localStorage.setItem('tezload_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('tezload_pricing', JSON.stringify(pricingSettings));
  }, [pricingSettings]);

  useEffect(() => {
    localStorage.setItem('tezload_drivers', JSON.stringify(drivers));
  }, [drivers]);

  useEffect(() => {
    localStorage.setItem('tezload_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('tezload_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Current active driver object
  const currentDriver = useMemo(() => {
    return drivers.find(d => d.id === currentDriverId) || drivers[0];
  }, [drivers, currentDriverId]);

  // Active user order
  const activeUserOrder = useMemo(() => {
    return orders.find(o => 
      ['created', 'searching_driver', 'driver_assigned', 'arrived_pickup', 'cargo_loaded', 'in_transit', 'arrived_dropoff'].includes(o.status)
    ) || null;
  }, [orders]);

  // Active driver order
  const activeDriverOrder = useMemo(() => {
    return orders.find(o => 
      o.driverId === currentDriverId && 
      ['driver_assigned', 'arrived_pickup', 'cargo_loaded', 'in_transit', 'arrived_dropoff'].includes(o.status)
    ) || null;
  }, [orders, currentDriverId]);

  // Dynamic Config Actions
  const updateAppConfig = useCallback((updates: Partial<AppConfig>) => {
    setAppConfig(prev => ({
      ...prev,
      ...updates,
      updatedAt: new Date().toISOString()
    }));
  }, []);

  const resetAppConfig = useCallback(() => {
    setAppConfig(initialAppConfig);
    setVehicles(defaultVehicles);
    setPricingSettings(defaultPricingSettings);
  }, []);

  // Pricing Engine Action
  const updateVehicle = useCallback((id: string, updates: Partial<VehicleTypeConfig>) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v));
  }, []);

  const updatePricingSettings = useCallback((updates: Partial<PricingSettings>) => {
    setPricingSettings(prev => ({ ...prev, ...updates }));
  }, []);

  // Calculate pricing breakdown
  const calculateEstimate = useCallback((
    vehicleId: string, 
    distanceKm: number, 
    loadersCount: number, 
    floorPickup: number, 
    floorDropoff: number, 
    isRushHour = false
  ) => {
    const vehicle = vehicles.find(v => v.id === vehicleId) || vehicles[0];
    const baseFare = vehicle.baseFare;
    const distanceFee = Math.round(distanceKm * vehicle.perKmRate);
    const loaderFee = loadersCount * pricingSettings.loaderFeePerPerson;
    
    // Extra stairs fee if floor > 1 without elevator
    const totalExtraFloors = Math.max(0, floorPickup - 1) + Math.max(0, floorDropoff - 1);
    const stairsFee = loadersCount > 0 ? totalExtraFloors * pricingSettings.floorStairsFee : 0;
    
    const rushMultiplier = isRushHour ? pricingSettings.rushHourMultiplier : 1.0;
    const subtotal = (baseFare + distanceFee + loaderFee + stairsFee) * rushMultiplier;
    const totalAmount = Math.max(pricingSettings.minimumFare, Math.round(subtotal / 100) * 100);
    
    const platformCommission = Math.round(totalAmount * (pricingSettings.platformCommissionPercent / 100));
    const driverEarnings = totalAmount - platformCommission;

    return {
      baseFare,
      distanceFee,
      loaderFee,
      stairsFee,
      rushMultiplier,
      totalAmount,
      platformCommission,
      driverEarnings,
    };
  }, [vehicles, pricingSettings]);

  // Driver Online toggle
  const toggleDriverOnline = useCallback((driverId: string) => {
    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) {
        const nextOnline = !d.isOnline;
        return {
          ...d,
          isOnline: nextOnline,
          currentStatus: nextOnline ? 'idle' : 'offline'
        };
      }
      return d;
    }));
  }, []);

  // Verify KYC
  const verifyDriverKYC = useCallback((driverId: string, status: 'verified' | 'rejected') => {
    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) {
        return {
          ...d,
          verificationStatus: status,
          documents: {
            ...d.documents,
            verifiedAt: status === 'verified' ? new Date().toISOString() : undefined
          }
        };
      }
      return d;
    }));
  }, []);

  const updateDriverLocation = useCallback((driverId: string, lat: number, lng: number, heading?: number) => {
    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) {
        return {
          ...d,
          lat,
          lng,
          heading: heading ?? d.heading
        };
      }
      return d;
    }));
  }, []);

  // Create Order Workflow
  const createOrder = useCallback(async (data: {
    vehicleTypeId: string;
    pickup: LocationPoint;
    dropoff: LocationPoint;
    cargo: OrderItem;
    loadersCount: number;
    floorPickup: number;
    floorDropoff: number;
    distanceKm: number;
    estimatedMinutes: number;
    paymentMethod: 'click' | 'payme' | 'cash' | 'corporate';
    userName?: string;
    userPhone?: string;
  }): Promise<Order> => {
    const vehicle = vehicles.find(v => v.id === data.vehicleTypeId) || vehicles[0];
    const pricing = calculateEstimate(
      data.vehicleTypeId,
      data.distanceKm,
      data.loadersCount,
      data.floorPickup,
      data.floorDropoff
    );

    const newOrder: Order = {
      id: `ord-${Date.now().toString().slice(-6)}`,
      orderNumber: `TZ-${Math.floor(10000 + Math.random() * 90000)}`,
      userId: 'usr-current',
      userName: data.userName || 'Jamshid Bahodirov',
      userPhone: data.userPhone || '+998 90 777 01 02',
      vehicleTypeId: data.vehicleTypeId,
      vehicleTypeName: vehicle.name,
      pickup: data.pickup,
      dropoff: data.dropoff,
      cargo: data.cargo,
      loadersCount: data.loadersCount,
      floorPickup: data.floorPickup,
      floorDropoff: data.floorDropoff,
      distanceKm: data.distanceKm,
      estimatedMinutes: data.estimatedMinutes,
      pricing,
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentMethod === 'cash' ? 'pending' : 'paid',
      status: 'searching_driver',
      createdAt: new Date().toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);

    // Trigger Firebase Realtime Broadcast to online matching drivers
    // Find matching online driver for vehicle
    const matchingDriver = drivers.find(d => d.isOnline && (d.vehicleId === data.vehicleTypeId || d.currentStatus === 'idle'));
    
    if (matchingDriver) {
      setTimeout(() => {
        setIncomingOrderAlert({
          ...newOrder,
          driverId: matchingDriver.id,
        });
      }, 1500);
    } else {
      // Auto-assign first driver after 4 seconds if testing
      setTimeout(() => {
        const available = drivers.find(d => d.isOnline) || drivers[0];
        acceptOrder(newOrder.id, available.id);
      }, 4500);
    }

    return newOrder;
  }, [vehicles, calculateEstimate, drivers]);

  // Accept incoming order by driver
  const acceptOrder = useCallback((orderId: string, driverId: string) => {
    const driver = drivers.find(d => d.id === driverId) || drivers[0];
    setIncomingOrderAlert(null);

    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          driverId: driver.id,
          driverName: driver.fullName,
          driverPhone: driver.phone,
          driverPlate: driver.plateNumber,
          driverAvatar: driver.avatar,
          driverRating: driver.rating,
          status: 'driver_assigned' as OrderStatus,
        };
      }
      return o;
    }));

    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) {
        return {
          ...d,
          currentStatus: 'en_route_pickup'
        };
      }
      return d;
    }));
  }, [drivers]);

  const rejectIncomingOrder = useCallback(() => {
    setIncomingOrderAlert(null);
  }, []);

  // Advance Order Lifecycle (Simulating real delivery stages)
  const advanceOrderStatus = useCallback((orderId: string, targetStatus?: OrderStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        let next: OrderStatus = o.status;
        if (targetStatus) {
          next = targetStatus;
        } else {
          switch (o.status) {
            case 'searching_driver': next = 'driver_assigned'; break;
            case 'driver_assigned': next = 'arrived_pickup'; break;
            case 'arrived_pickup': next = 'cargo_loaded'; break;
            case 'cargo_loaded': next = 'in_transit'; break;
            case 'in_transit': next = 'arrived_dropoff'; break;
            case 'arrived_dropoff': next = 'completed'; break;
            default: break;
          }
        }

        const isCompleted = next === 'completed';

        // If completed, update driver wallet and ledger
        if (isCompleted && o.driverId) {
          const completedAt = new Date().toISOString();
          // Update driver stats
          setDrivers(dPrev => dPrev.map(d => {
            if (d.id === o.driverId) {
              return {
                ...d,
                currentStatus: 'idle',
                totalTrips: d.totalTrips + 1,
                walletBalance: d.walletBalance + o.pricing.driverEarnings,
                todayEarnings: d.todayEarnings + o.pricing.driverEarnings,
              };
            }
            return d;
          }));

          // Create ledger transactions
          const newTxList: FinancialTransaction[] = [
            {
              id: `tx-${Date.now()}-1`,
              orderId: o.orderNumber,
              type: 'order_payment',
              amount: o.pricing.totalAmount,
              method: o.paymentMethod === 'corporate' ? 'bank_transfer' : o.paymentMethod,
              status: 'successful',
              timestamp: completedAt,
              referenceId: `GATE_${Math.floor(1000000 + Math.random() * 9000000)}`,
              partyName: o.userName,
            },
            {
              id: `tx-${Date.now()}-2`,
              orderId: o.orderNumber,
              type: 'commission_deduction',
              amount: o.pricing.platformCommission,
              method: 'bank_transfer',
              status: 'successful',
              timestamp: completedAt,
              referenceId: `COMM_${o.orderNumber}`,
              partyName: 'Tezload Platform (12%)',
            }
          ];

          setTransactions(tPrev => [...newTxList, ...tPrev]);

          return {
            ...o,
            status: next,
            paymentStatus: 'paid',
            completedAt,
          };
        }

        // Update driver currentStatus for active trip
        if (o.driverId) {
          let driverStatus: DriverProfile['currentStatus'] = 'idle';
          if (next === 'driver_assigned' || next === 'arrived_pickup') driverStatus = 'en_route_pickup';
          if (next === 'cargo_loaded') driverStatus = 'loading';
          if (next === 'in_transit') driverStatus = 'in_transit';
          if (next === 'arrived_dropoff') driverStatus = 'unloading';
          if (next === 'completed' || next === 'cancelled') driverStatus = 'idle';

          setDrivers(dPrev => dPrev.map(d => d.id === o.driverId ? { ...d, currentStatus: driverStatus } : d));
        }

        return { ...o, status: next };
      }
      return o;
    }));
  }, []);

  // Cancel order
  const cancelOrder = useCallback((orderId: string, reason?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        if (o.driverId) {
          setDrivers(dPrev => dPrev.map(d => d.id === o.driverId ? { ...d, currentStatus: 'idle' } : d));
        }
        return {
          ...o,
          status: 'cancelled',
          userComment: reason ? `Cancelled: ${reason}` : 'Cancelled by user',
        };
      }
      return o;
    }));
  }, []);

  // Rate order
  const rateOrder = useCallback((orderId: string, rating: number, comment?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          userRating: rating,
          userComment: comment || 'Smooth delivery!',
        };
      }
      return o;
    }));
  }, []);

  // Payout request
  const requestDriverPayout = useCallback((driverId: string, amount: number) => {
    const driver = drivers.find(d => d.id === driverId);
    if (!driver || driver.walletBalance < amount) return;

    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) {
        return {
          ...d,
          walletBalance: d.walletBalance - amount
        };
      }
      return d;
    }));

    const payoutTx: FinancialTransaction = {
      id: `tx-${Date.now()}`,
      orderId: 'PAYOUT',
      type: 'driver_payout',
      amount,
      method: 'bank_transfer',
      status: 'successful',
      timestamp: new Date().toISOString(),
      referenceId: `PAYOUT_${Math.floor(100000 + Math.random() * 900000)}`,
      partyName: `${driver.fullName} (${driver.phone})`,
    };

    setTransactions(prev => [payoutTx, ...prev]);
  }, [drivers]);

  // Simulated GPS Telemetry heartbeat (moves active in-transit drivers along map path)
  useEffect(() => {
    if (!isSimulationRunning) return;

    const interval = setInterval(() => {
      setDrivers(prev => prev.map(driver => {
        if (driver.currentStatus === 'in_transit' || driver.currentStatus === 'en_route_pickup') {
          // slight random jitter moving towards destination or path
          const latDelta = (Math.random() - 0.48) * 0.0008;
          const lngDelta = (Math.random() - 0.48) * 0.0008;
          const newHeading = (driver.heading + (Math.random() * 20 - 10) + 360) % 360;
          return {
            ...driver,
            lat: Number((driver.lat + latDelta).toFixed(6)),
            lng: Number((driver.lng + lngDelta).toFixed(6)),
            heading: Math.round(newHeading),
          };
        }
        return driver;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [isSimulationRunning]);

  return (
    <TezloadContext.Provider
      value={{
        viewMode,
        setViewMode,
        adminTab,
        setAdminTab,
        userTab,
        setUserTab,
        driverTab,
        setDriverTab,
        appConfig,
        updateAppConfig,
        resetAppConfig,
        vehicles,
        pricingSettings,
        updateVehicle,
        updatePricingSettings,
        calculateEstimate,
        drivers,
        currentDriver,
        setCurrentDriverId,
        toggleDriverOnline,
        verifyDriverKYC,
        updateDriverLocation,
        orders,
        activeUserOrder,
        activeDriverOrder,
        incomingOrderAlert,
        createOrder,
        acceptOrder,
        rejectIncomingOrder,
        advanceOrderStatus,
        cancelOrder,
        rateOrder,
        transactions,
        requestDriverPayout,
        isSimulationRunning,
        setIsSimulationRunning,
      }}
    >
      {children}
    </TezloadContext.Provider>
  );
};

export const useTezload = () => {
  const context = useContext(TezloadContext);
  if (!context) {
    throw new Error('useTezload must be used within a TezloadProvider');
  }
  return context;
};
