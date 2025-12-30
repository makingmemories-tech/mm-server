export interface CreateOrderPayload {
    amount: number;
    currency: string;
    notes?: Record<string, string>;
}