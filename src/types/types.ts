export type GetOrderUserCaseOutput = {
  id: string;
  tenantId: string;
  customerId?: string;
  items: {
    quantity: number;
    price: number;
    imageUrl?: string;
    productId: string;
    productName: string;
  }[];
  amount: number;
  dateOfOrder: Date;
  status?: {
    id: string;
    name: string;
    color: string;
  };
  customer?: {
    id: string;
    tenantId: string;
    name: string;
    email: string;
    phone: string;
  };
};
