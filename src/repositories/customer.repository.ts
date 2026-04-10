import { ObjectId } from "mongodb";
import { MongoRepository } from "typeorm";
import { CustomerMongoEntity } from "../database/entities/mongo/customer.mongo.entity";
import { mongoDataSource } from "../database/mongo-data-source";

export class CustomerRepository {
  private get repository(): MongoRepository<CustomerMongoEntity> {
    return mongoDataSource.getMongoRepository(CustomerMongoEntity);
  }

  async create(data: Partial<CustomerMongoEntity>): Promise<CustomerMongoEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async save(entity: CustomerMongoEntity): Promise<CustomerMongoEntity> {
    return this.repository.save(entity);
  }

  async findAll(): Promise<CustomerMongoEntity[]> {
    return this.repository.find();
  }

  async findAllByTenant(tenantId: string): Promise<CustomerMongoEntity[]> {
    return this.repository.findBy({ tenantId });
  }

  async findByIdAndTenant(id: string, tenantId: string): Promise<CustomerMongoEntity | null> {
    return this.repository.findOneBy({ _id: new ObjectId(id), tenantId });
  }

  async deleteById(id: string): Promise<void> {
    await this.repository.deleteOne({ _id: new ObjectId(id) });
  }

  async deleteByIdAndTenant(id: string, tenantId: string): Promise<void> {
    await this.repository.deleteOne({ _id: new ObjectId(id), tenantId });
  }
}
