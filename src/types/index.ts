// Tipos TypeScript para CodoChain

export type UserProfile = 'vendedor' | 'comprador' | null;

export interface Invoice {
  id: string;
  company: string;
  amount: number;
  discount: number;
  priceToSell: number;
  daysToMaturity: number;
  dueDate: string;
  rating: 'A+' | 'A' | 'B+' | 'B' | 'C';
  description: string;
  buyer: string;
  status: 'available' | 'financed' | 'paid' | 'pending';
  financed?: number; // Porcentaje financiado
  createdAt?: string;
}

export interface Investment {
  id: string;
  invoiceId: string;
  company: string;
  amount: number;
  invested: number;
  roi: number;
  willReceive: number;
  profit: number;
  dueDate: string;
  daysRemaining: number;
  status: 'activa' | 'pagada' | 'vencida';
  progress: number;
  description: string;
  investedDate: string;
}

export interface WalletData {
  address: string;
  usdcBalance: number;
  xlmBalance: number;
}

export interface UserStats {
  // Vendedor
  totalFacturado?: number;
  liquidezObtenida?: number;
  facturasActivas?: number;
  comisionPromedio?: number;
  
  // Comprador
  totalInvertido?: number;
  rendimientoActual?: number;
  inversionesActivas?: number;
  promedioROI?: number;
}

