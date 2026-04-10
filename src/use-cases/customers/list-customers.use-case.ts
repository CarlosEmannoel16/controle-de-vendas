import { CustomerMongoEntity } from "../../database/entities/mongo/customer.mongo.entity";
import { CustomerRepository } from "../../repositories/customer.repository";

type ListCustomersInput = {
  tenantId: string;
};

export class ListCustomersUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async handler(input: ListCustomersInput): Promise<CustomerMongoEntity[]> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    console.log("Listing customers for tenant:", input.tenantId);
    return this.customerRepository.findAllByTenant(input.tenantId);
  }
}
