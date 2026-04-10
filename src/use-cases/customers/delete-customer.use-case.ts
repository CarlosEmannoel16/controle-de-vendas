import { CustomerRepository } from "../../repositories/customer.repository";

type DeleteCustomerInput = {
  tenantId: string;
  id: string;
};

export class DeleteCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async handler(input: DeleteCustomerInput): Promise<void> {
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

    await this.customerRepository.deleteByIdAndTenant(input.id, input.tenantId);
  }
}
