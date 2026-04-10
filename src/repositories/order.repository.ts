import { ObjectId } from "mongodb";
import { MongoRepository } from "typeorm";
import { OrderMongoEntity } from "../database/entities/mongo/order.mongo.entity";
import { mongoDataSource } from "../database/mongo-data-source";

export class OrderRepository {
  private get repository(): MongoRepository<OrderMongoEntity> {
    return mongoDataSource.getMongoRepository(OrderMongoEntity);
  }

  async create(data: Partial<OrderMongoEntity>): Promise<OrderMongoEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async save(entity: OrderMongoEntity): Promise<OrderMongoEntity> {
    return this.repository.save(entity);
  }

  async findAll(tenantId: string): Promise<OrderMongoEntity[]> {
    return this.repository.find({ where: { tenantId } });
  }

  async findById(id: string, tenantId: string): Promise<OrderMongoEntity | null> {
    return this.repository.findOneBy({ _id: new ObjectId(id), tenantId });
  }

  async update(
    id: string,
    tenantId: string,
    data: Partial<OrderMongoEntity>
  ): Promise<OrderMongoEntity | null> {
    const repo = this.repository;
    const order = await repo.findOneBy({ _id: new ObjectId(id), tenantId });
    if (!order) return null;
    Object.assign(order, data);
    await repo.save(order);
    return order;
  }

  async delete(id: string, tenantId: string): Promise<void> {
    await this.repository.deleteOne({ _id: new ObjectId(id), tenantId });
  }

  async findByCustomerId(customerId: string, tenantId: string): Promise<OrderMongoEntity[]> {
    return this.repository.find({ where: { customerId, tenantId } });
  }
}
