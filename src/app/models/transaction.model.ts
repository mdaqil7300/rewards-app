export interface Transaction {
    customerId: number;
    customerName: string;
    transactionId: number;
    amount: number;
    date: string;
    rewardPoints?: number;
}
