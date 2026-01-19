export interface ChargingStation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  distance: number;
  costPerKwh: number;
  chargerPower: number;
  waitingTime: number;
  isSolarPowered: boolean;
  address: string;
}

export interface VehicleModel {
  id: string;
  name: string;
  type: 'car' | 'bike';
  batteryCapacity: number; // kWh
  averageConsumption: number; // kWh/100km for cars, kWh/100km for bikes
}

export const vehicleModels: VehicleModel[] = [
  {
    id: 'tata-nexon',
    name: 'Tata Nexon EV',
    type: 'car',
    batteryCapacity: 30.2,
    averageConsumption: 15, // kWh/100km
  },
  {
    id: 'mg-zs',
    name: 'MG ZS EV',
    type: 'car',
    batteryCapacity: 50.3,
    averageConsumption: 18,
  },
  {
    id: 'ola-s1',
    name: 'Ola S1 Pro',
    type: 'bike',
    batteryCapacity: 4,
    averageConsumption: 3, // kWh/100km
  },
  {
    id: 'ather-450x',
    name: 'Ather 450X',
    type: 'bike',
    batteryCapacity: 3.7,
    averageConsumption: 2.8,
  },
];

// Simulated user location (Mumbai coordinates)
export const userLocation = {
  latitude: 19.0760,
  longitude: 72.8777,
  city: 'Mumbai',
};

// Mock charging stations around Mumbai
export const chargingStations: ChargingStation[] = [
  {
    id: 'station-1',
    name: 'Reliance EV Charging Hub',
    latitude: 19.0765,
    longitude: 72.8772,
    distance: 0.5,
    costPerKwh: 8,
    chargerPower: 50,
    waitingTime: 0,
    isSolarPowered: true,
    address: 'Bandra West, Mumbai',
  },
  {
    id: 'station-2',
    name: 'Tata Power Charging Station',
    latitude: 19.0720,
    longitude: 72.8820,
    distance: 1.2,
    costPerKwh: 7,
    chargerPower: 22,
    waitingTime: 5,
    isSolarPowered: false,
    address: 'Andheri East, Mumbai',
  },
  {
    id: 'station-3',
    name: 'Mahindra Electric Fast Charge',
    latitude: 19.0800,
    longitude: 72.8750,
    distance: 0.8,
    costPerKwh: 9,
    chargerPower: 150,
    waitingTime: 2,
    isSolarPowered: true,
    address: 'Bandra Kurla Complex, Mumbai',
  },
  {
    id: 'station-4',
    name: 'ChargePoint EV Station',
    latitude: 19.0690,
    longitude: 72.8700,
    distance: 1.8,
    costPerKwh: 6,
    chargerPower: 11,
    waitingTime: 0,
    isSolarPowered: false,
    address: 'Lower Parel, Mumbai',
  },
  {
    id: 'station-5',
    name: 'ION Energy Quick Charge',
    latitude: 19.0820,
    longitude: 72.8800,
    distance: 1.5,
    costPerKwh: 8.5,
    chargerPower: 75,
    waitingTime: 8,
    isSolarPowered: true,
    address: 'Worli, Mumbai',
  },
];

export function calculateChargingPrediction(
  station: ChargingStation,
  vehicle: VehicleModel | null,
  targetCharge: number = 80 // Default to 80% charge
) {
  if (!vehicle) {
    return {
      energyRequired: 0,
      chargingCost: 0,
      chargingTime: 0,
    };
  }

  // Calculate energy required to reach target charge
  const energyRequired = (vehicle.batteryCapacity * targetCharge) / 100;

  // Calculate charging cost
  const chargingCost = energyRequired * station.costPerKwh;

  // Calculate charging time in minutes
  // Using charging rate = min(vehicle capacity, charger power) * efficiency factor
  const chargingRate = Math.min(vehicle.batteryCapacity, station.chargerPower) * 0.85; // 85% efficiency
  const chargingTime = (energyRequired / chargingRate) * 60; // Convert to minutes

  return {
    energyRequired: Math.round(energyRequired * 10) / 10,
    chargingCost: Math.round(chargingCost),
    chargingTime: Math.round(chargingTime),
  };
}

export function getDirectionsUrl(station: ChargingStation, userLat: number, userLng: number) {
  return `https://www.google.com/maps/dir/${userLat},${userLng}/${station.latitude},${station.longitude}`;
}