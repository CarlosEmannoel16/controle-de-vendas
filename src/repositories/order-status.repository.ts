import { MongoRepository, ObjectId } from "typeorm";
import { OrderStatusMongoEntity } from "../database/entities/mongo/order-status.mongo.entity";
import { mongoDataSource } from "../database/mongo-data-source";

export class OrderStatusRepository {
  private get repository(): MongoRepository<OrderStatusMongoEntity> {
    return mongoDataSource.getMongoRepository(OrderStatusMongoEntity);
  }

  async create(input: { tenantId: string; name: string; color: string; isDefault?: boolean }) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findById(id: string, tenantId: string) {
    return this.repository.findOne({ where: { _id: id, tenantId } });
  }

  async findAll(tenantId: string) {
    return this.repository.find({ where: { tenantId } });
  }

  async update(id: string, tenantId: string, data: Partial<OrderStatusMongoEntity>) {
    await this.repository.update({ id: new ObjectId(id), tenantId }, data);
    return this.findById(id, tenantId);
  }

  async delete(id: string, tenantId: string) {
    await this.repository.delete({ id: new ObjectId(id), tenantId });
  }
}
