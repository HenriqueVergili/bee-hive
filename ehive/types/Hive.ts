export interface Hive {
  contracts: any;
  id: string;
  name: string;
  temperature: number;
  humidity: number;
  sound: number;
  weight: number;
  imageUrl: string | any;
  details: string;
  beeType: string;
  latitude?: number;
  longitude?: number;
}
