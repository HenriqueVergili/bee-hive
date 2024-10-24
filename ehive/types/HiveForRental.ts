import { Hive } from "./Hive";

export interface HiveForRental extends Hive {
  price: number;
  rentalDuration: string;
  location: string;
  renterEmail: string;
  renterPhone: string;
}
