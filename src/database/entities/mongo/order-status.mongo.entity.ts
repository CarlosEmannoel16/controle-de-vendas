import { ObjectId } from "mongodb";
import { Column, Entity, ObjectIdColumn } from "typeorm";

@Entity({ name: "order_status" })
export class OrderStatusMongoEntity {
  @ObjectIdColumn()
  id!: ObjectId;

  @Column({ type: "string" })
  tenantId!: string;

  @Column({ type: "string" })
  name!: string;

  @Column({ type: "string" })
  color!: string;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;

  @Column({ type: "boolean", default: false })
  isDefault!: boolean;
}
