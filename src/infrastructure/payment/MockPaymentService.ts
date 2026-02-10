import { PaymentService } from "../../ports/PaymentService";

export class MockPaymentService implements PaymentService {  
    async charge(userId: string, amount: number, paymentMethod: string): Promise<"SUCCESS" | "FAILED"> {
        return "SUCCESS";
    }
}