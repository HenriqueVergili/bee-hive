import { Hive } from "./Hive";

export interface Rental {
  id: string;
  hive: Hive;
  price: number;
  rentalDuration: string;
  location: string;
  renterEmail: string;
  startDate: string;
  endDate: string;
}
