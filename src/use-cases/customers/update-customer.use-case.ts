import { CustomerMongoEntity } from "../../database/entities/mongo/customer.mongo.entity";
import { CustomerRepository } from "../../repositories/customer.repository";

type UpdateCustomerInput = {
  tenantId: string;
  id: string;
  name?: string;
  phones?: string[];
  emails?: string[];
};

export class UpdateCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async handler(input: UpdateCustomerInput): Promise<CustomerMongoEntity> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    const currentCustomer = await this.customerRepository.findByIdAndTenant(
      input.id,
      input.tenantId
    );

    if (!currentCustomer) {
      throw new Error("Customer not found");
    }

    const updatedCustomer: CustomerMongoEntity = {
      ...currentCustomer,
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.phones !== undefined ? { phones: input.phones } : {}),
      ...(input.emails !== undefined ? { emails: input.emails } : {})
    };

    return this.customerRepository.save(updatedCustomer);
  }
}
