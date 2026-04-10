import { Repository } from "typeorm";
import { UserPostgresEntity } from "../database/entities/postgres/user.postgres.entity";
import { postgresDataSource } from "../database/postgres-data-source";

export class UserRepository {
  private get repository(): Repository<UserPostgresEntity> {
    return postgresDataSource.getRepository(UserPostgresEntity);
  }

  async create(data: Partial<UserPostgresEntity>): Promise<UserPostgresEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async save(entity: UserPostgresEntity): Promise<UserPostgresEntity> {
    return this.repository.save(entity);
  }

  async findAll(): Promise<UserPostgresEntity[]> {
    return this.repository.find();
  }

  async findAllByTenant(tenantId: string): Promise<UserPostgresEntity[]> {
    return this.repository.findBy({ tenantId });
  }

  async findById(id: string): Promise<UserPostgresEntity | null> {
    return this.repository.findOneBy({ id });
  }

  async findByEmail(email: string): Promise<UserPostgresEntity | null> {
    return this.repository.findOneBy({ email });
  }

  async findByIdAndTenant(id: string, tenantId: string): Promise<UserPostgresEntity | null> {
    return this.repository.findOneBy({ id, tenantId });
  }

  async deleteById(id: string): Promise<void> {
    await this.repository.delete({ id });
  }

  async deleteByIdAndTenant(id: string, tenantId: string): Promise<void> {
    await this.repository.delete({ id, tenantId });
  }
}
