import { CustomerMongoEntity } from "../../database/entities/mongo/customer.mongo.entity";
import { CustomerRepository } from "../../repositories/customer.repository";

type GetCustomerInput = {
  tenantId: string;
  id: string;
};

export class GetCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async handler(input: GetCustomerInput): Promise<CustomerMongoEntity | null> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    return this.customerRepository.findByIdAndTenant(input.id, input.tenantId);
  }
}
