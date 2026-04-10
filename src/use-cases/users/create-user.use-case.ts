import { v4 } from "uuid";
import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import { UserRepository } from "../../repositories/user.repository";
import { OrderStatusRepository } from "../../repositories";

type CreateUserInput = {
  name: string;
  email: string;
  password: string;
};

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly orderStatusRepository: OrderStatusRepository
  ) {}

  async handler(input: CreateUserInput): Promise<UserPostgresEntity> {
    const tenantId = v4();

    const response = await this.userRepository.create({
      tenantId,
      name: input.name,
      email: input.email,
      password: input.password
    });

    const defaultStatuses = [
      { name: "Pendente", color: "#FFA500" },
      { name: "Em Processamento", color: "#0000FF" },
      { name: "Enviado", color: "#008000" },
      { name: "Entregue", color: "#4B0082" },
      { name: "Cancelado", color: "#FF0000" }
    ];

    for (const status of defaultStatuses) {
      await this.orderStatusRepository.create({
        tenantId,
        name: status.name,
        color: status.color,
        isDefault: true
      });
    }

    return response;
  }
}
