export type OrderItem = {
  productId: string;
  quantity: number;
  price: number;
  amount: number;
};

export class Order {
  id!: string;
  tenantId!: string;
  name!: string;
  customerId?: string;
  dateOfOrder!: Date;
  statusId!: string;
  items!: OrderItem[];
}
