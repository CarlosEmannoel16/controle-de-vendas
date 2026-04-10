import { ObjectId } from "mongodb";
import { MongoRepository } from "typeorm";
import { ProductMongoEntity } from "../database/entities/mongo/product.mongo.entity";
import { mongoDataSource } from "../database/mongo-data-source";

export class ProductRepository {
  private get repository(): MongoRepository<ProductMongoEntity> {
    return mongoDataSource.getMongoRepository(ProductMongoEntity);
  }

  async create(data: Partial<ProductMongoEntity>): Promise<ProductMongoEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async save(entity: ProductMongoEntity): Promise<ProductMongoEntity> {
    return this.repository.save(entity);
  }

  async findAllByTenant(tenantId: string): Promise<ProductMongoEntity[]> {
    return this.repository.findBy({ tenantId });
  }

  async findByIdAndTenant(id: string, tenantId: string): Promise<ProductMongoEntity | null> {
    return this.repository.findOneBy({ _id: new ObjectId(id), tenantId });
  }

  async deleteByIdAndTenant(id: string, tenantId: string): Promise<void> {
    await this.repository.deleteOne({ _id: new ObjectId(id), tenantId });
  }

  async findByBarcodeAndTenant(
    codeBar: string,
    tenantId: string
  ): Promise<ProductMongoEntity | null> {
    return this.repository.findOneBy({ codeBar, tenantId });
  }

  async update(id: string, tenantId: string, data: Partial<ProductMongoEntity>): Promise<void> {
    await this.repository.updateOne({ _id: new ObjectId(id), tenantId }, { $set: data });
  }

  findByIdsAndTenant(ids: string[], tenantId: string): Promise<ProductMongoEntity[]> {
    const objectIds = ids.map((id) => new ObjectId(id));
    return this.repository.findBy({ _id: { $in: objectIds }, tenantId });
  }

  async decrementQuantities(id: string, tenantId: string, quantity: number): Promise<void> {
    await this.repository.updateOne(
      { _id: new ObjectId(id), tenantId },
      { $inc: { quantity: -quantity } }
    );
  }
}
