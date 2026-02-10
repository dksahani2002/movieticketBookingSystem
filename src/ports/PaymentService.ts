export interface PaymentService {  
    charge(userId: string, amount: number, paymentMethod: string): Promise<"SUCCESS" | "FAILED">;
}