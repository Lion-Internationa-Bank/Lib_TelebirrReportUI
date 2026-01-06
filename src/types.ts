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