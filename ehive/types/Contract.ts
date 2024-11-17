export type ContractType = "Aluguel" | "Serviço";

export interface Contract {
  id: string;
  type: ContractType;
  requesterName: string;
  description: string;
  product: string;
  duration: string;
}
