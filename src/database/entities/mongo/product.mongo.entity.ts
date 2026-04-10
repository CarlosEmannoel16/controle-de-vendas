import { ObjectId } from "mongodb";
import { Column, CreateDateColumn, Entity, ObjectIdColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "products" })
export class ProductMongoEntity {
  @ObjectIdColumn()
  id!: ObjectId;

  @Column({ type: "string" })
  tenantId!: string;

  @Column({ type: "string" })
  name!: string;

  @Column({ type: "string" })
  codeBar!: string;

  @Column({ type: "int" })
  price!: number;

  @Column({ type: "int" })
  quantity!: number;

  @Column({ type: "array" })
  imageUrls!: string[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
