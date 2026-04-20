import { Injectable } from '@nestjs/common';
import { ICreatePayment, YooCheckout } from '@a2seven/yoo-checkout';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { randomUUID } from 'crypto';

const YouKassa = new YooCheckout({
  shopId: '1316158',
  secretKey: 'test_U-MpaRM5n2c54-6pTQeFQ8nquPTqV5u-Eg3ZPYxEKr4',
});

@Injectable()
export class PaymentService {
  async create(dto: CreatePaymentDto) {
    const { value, userId, orderId } = dto;

    const idempotenceKey = randomUUID();
    const createPayload: ICreatePayment = {
      amount: {
        value,
        currency: 'RUB',
      },
      capture: true,
      payment_method_data: {
        type: 'bank_card',
      },
      confirmation: {
        type: 'redirect',
        return_url: 'http://localhost:3000/?payseccues',
      },
      metadata: {
        orderId,
        userId, // необя
      },
    };
    try {
      const payment = await YouKassa.createPayment(
        createPayload,
        idempotenceKey,
      );
      console.log(payment);
      return { payment };
    } catch (error) {
      console.error(error.data);
    }
  }
  notification(body: any) {
    console.log(body, '++++');
  }
}
