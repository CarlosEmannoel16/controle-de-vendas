import { CustomerMongoEntity } from "../../database/entities/mongo/customer.mongo.entity";
import { CustomerRepository } from "../../repositories/customer.repository";

type CreateCustomerInput = {
  tenantId: string;
  name: string;
  phones: string[];
  emails: string[];
};

export class CreateCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async handler(input: CreateCustomerInput): Promise<CustomerMongoEntity> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    console.log("Creating customer with input:", input);

    return this.customerRepository.create({
      tenantId: input.tenantId,
      name: input.name,
      phones: input.phones,
      emails: input.emails
    });
  }
}
