export interface TelebirrTx {
  no: number;
  date: string; // "2025-12-23 09:57:49+03"
  senderAccountNumber: string;
  amount: number;
  phone: string;
  telebirrTransactionId: string;
  branch: string;
  customerName?: string;   
  eventNumber: string;
  transferStatus: string;
  telebirrStatus: string;
}

// types.ts
export interface TelebirrOldTx {
  no: number;
  date: string;
  senderAccountNumber: string;
  branch: string | null;
  amount: number;
  phone: string;
  customerName: string | null;
  telebirrTransactionId: string;
  eventNumber: string;
  transferStatus: string;
  telebirrStatus: string;
}

export interface TelebirrNewTx {
  no: number;
  date: string;
  senderAccountNumber: string;
  customerName: string;
  branch: string;
  amount: number;
  phone: string;
  telebirrTransactionId: string;
  eventNumber: string;
  transferStatus: string;
  telebirrStatus: string;
}

export interface TelebirrMerchantTx {
  no: number;
  date: string;
  merchantId: string;
  merchantName: string;
  customerName: string;
  accountDebited: string;
  branch: string;
  amount: string;
  transactionType: string;
  cbsTransactionId: string;
  telebirrTransactionId: string;
  responseCode: string;
  responseMessage: string;
  status: string;
  simulation: string;
  approvedBy: string;
  approvedDate: string;
}

export interface MpesaTx {
  no: number;
  date: string;
  senderAccountNumber: string;
  customerName: string;
  branch: string;
  amount: number;
  phone: string;
  mpesaTransactionId: string;
  eventNumber: string;
  transferStatus: string;
  mpesaStatus: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  count: number;
  data: T[];
}