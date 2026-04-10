import { ObjectId } from "mongodb";
import { Column, Entity, ObjectIdColumn } from "typeorm";

type OrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  amount: number;
};

@Entity({ name: "orders" })
export class OrderMongoEntity {
  @ObjectIdColumn()
  id!: ObjectId;

  @Column({ type: "string" })
  tenantId!: string;

  @Column({ type: "string" })
  customerId?: string;

  @Column({ type: "date" })
  dateOfOrder!: Date;

  @Column({ type: "string" })
  statusId!: string;

  @Column({ type: "array" })
  items!: OrderItem[];
}
