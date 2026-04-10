import { ObjectId } from "mongodb";
import { Column, Entity, ObjectIdColumn } from "typeorm";

@Entity({ name: "customers" })
export class CustomerMongoEntity {
  @ObjectIdColumn()
  id!: ObjectId;

  @Column({ type: "string" })
  tenantId!: string;

  @Column({ type: "string" })
  name!: string;

  @Column({ type: "array" })
  phones!: string[];

  @Column({ type: "array" })
  emails!: string[];
}
