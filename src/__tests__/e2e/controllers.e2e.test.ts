import { ObjectId } from "mongodb";
import { hash } from "bcryptjs";
import jwt from "jsonwebtoken";
import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { app } from "../../app";
import { CustomerMongoEntity } from "../../database/entities/mongo/customer.mongo.entity";
import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import {
  CustomerRepository,
  ProductRepository,
  SessionRepository,
  UserRepository
} from "../../repositories";

const AUTH_USER_ID = "u-auth";
const AUTH_TENANT_ID = "t-1";
const AUTH_TOKEN_ID = "token-auth-1";

const authHeader = (): string => {
  const secret = process.env.JWT_SECRET ?? "dev-jwt-secret";

  return `Bearer ${jwt.sign(
    {
      tenantId: AUTH_TENANT_ID,
      tokenId: AUTH_TOKEN_ID
    },
    secret,
    {
      subject: AUTH_USER_ID,
      expiresIn: "1h"
    }
  )}`;
};

describe("controllers e2e", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(SessionRepository.prototype, "findActiveByTokenId").mockResolvedValue({
      id: "session-1",
      userId: AUTH_USER_ID,
      tenantId: AUTH_TENANT_ID,
      tokenId: AUTH_TOKEN_ID,
      refreshTokenId: "refresh-token-1",
      ipAddress: null,
      userAgent: null,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      refreshExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      revokedAt: null
    });
    vi.spyOn(SessionRepository.prototype, "findActiveByTenantIdAndIp").mockResolvedValue(null);
    vi.spyOn(SessionRepository.prototype, "revokeByTokenId").mockResolvedValue();
  });

  it("POST /api/auth/register should register and return token", async () => {
    vi.spyOn(UserRepository.prototype, "findByEmail").mockResolvedValue(null);

    vi.spyOn(UserRepository.prototype, "create").mockImplementation(async (data) => {
      return {
        id: AUTH_USER_ID,
        tenantId: String(data.tenantId),
        name: String(data.name),
        email: String(data.email),
        password: String(data.password),
        createdAt: new Date(),
        updatedAt: new Date()
      };
    });

    vi.spyOn(SessionRepository.prototype, "create").mockResolvedValue({
      id: "session-register",
      userId: AUTH_USER_ID,
      tenantId: AUTH_TENANT_ID,
      tokenId: "token-register",
      refreshTokenId: "refresh-token-register",
      ipAddress: null,
      userAgent: null,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      refreshExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      revokedAt: null
    });

    const response = await request(app).post("/api/auth/register").send({
      tenantId: AUTH_TENANT_ID,
      name: "Register User",
      email: "register@example.com",
      password: "secret"
    });

    expect(response.status).toBe(201);
    expect(response.body.data.token).toBeTypeOf("string");
    expect(response.body.data.user.email).toBe("register@example.com");
  });

  it("POST /api/auth/login should login and return token", async () => {
    const passwordHash = await hash("secret", 10);

    vi.spyOn(UserRepository.prototype, "findByEmail").mockResolvedValue({
      id: AUTH_USER_ID,
      tenantId: AUTH_TENANT_ID,
      name: "Login User",
      email: "login@example.com",
      password: passwordHash,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    vi.spyOn(SessionRepository.prototype, "create").mockResolvedValue({
      id: "session-login",
      userId: AUTH_USER_ID,
      tenantId: AUTH_TENANT_ID,
      tokenId: "token-login",
      refreshTokenId: "refresh-token-login",
      ipAddress: null,
      userAgent: null,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      refreshExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      revokedAt: null
    });

    const response = await request(app).post("/api/auth/login").send({
      email: "login@example.com",
      password: "secret"
    });

    expect(response.status).toBe(200);
    expect(response.body.data.token).toBeTypeOf("string");
    expect(response.body.data.user.email).toBe("login@example.com");
  });

  it("GET /api/health should return API health", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "API is running" });
  });

  it("POST /api/products should create product", async () => {
    const product: ProductMongoEntity = {
      id: new ObjectId(),
      productId: "p-1",
      tenantId: "t-1",
      name: "Notebook",
      codeBar: "78910001",
      price: 199900,
      quantity: 10,
      imageUrls: ["https://img.test/1.png"],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    vi.spyOn(ProductRepository.prototype, "create").mockResolvedValue(product);

    const response = await request(app)
      .post("/api/products")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1")
      .send({
        productId: "p-1",
        name: "Notebook",
        codeBar: "78910001",
        price: 199900,
        quantity: 10,
        imageUrls: ["https://img.test/1.png"]
      });

    expect(response.status).toBe(201);
    expect(response.body.data.productId).toBe("p-1");
  });

  it("GET /api/products should list products", async () => {
    const products: ProductMongoEntity[] = [
      {
        id: new ObjectId(),
        productId: "p-1",
        tenantId: "t-1",
        name: "Notebook",
        codeBar: "78910001",
        price: 199900,
        quantity: 10,
        imageUrls: ["https://img.test/1.png"],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    vi.spyOn(ProductRepository.prototype, "findAllByTenant").mockResolvedValue(products);

    const response = await request(app)
      .get("/api/products")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
  });

  it("GET /api/products/:id should return product", async () => {
    const product: ProductMongoEntity = {
      id: new ObjectId(),
      productId: "p-1",
      tenantId: "t-1",
      name: "Notebook",
      codeBar: "78910001",
      price: 199900,
      quantity: 10,
      imageUrls: ["https://img.test/1.png"],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    vi.spyOn(ProductRepository.prototype, "findByIdAndTenant").mockResolvedValue(product);

    const response = await request(app)
      .get("/api/products/507f1f77bcf86cd799439011")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe("Notebook");
  });

  it("PUT /api/products/:id should update product", async () => {
    const current: ProductMongoEntity = {
      id: new ObjectId(),
      productId: "p-1",
      tenantId: "t-1",
      name: "Notebook",
      codeBar: "78910001",
      price: 199900,
      quantity: 10,
      imageUrls: ["https://img.test/1.png"],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const updated: ProductMongoEntity = { ...current, name: "Notebook Pro" };

    vi.spyOn(ProductRepository.prototype, "findByIdAndTenant").mockResolvedValue(current);
    vi.spyOn(ProductRepository.prototype, "save").mockResolvedValue(updated);

    const response = await request(app)
      .put("/api/products/507f1f77bcf86cd799439011")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1")
      .send({ name: "Notebook Pro" });

    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe("Notebook Pro");
  });

  it("DELETE /api/products/:id should delete product", async () => {
    const current: ProductMongoEntity = {
      id: new ObjectId(),
      productId: "p-1",
      tenantId: "t-1",
      name: "Notebook",
      codeBar: "78910001",
      price: 199900,
      quantity: 10,
      imageUrls: ["https://img.test/1.png"],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    vi.spyOn(ProductRepository.prototype, "findByIdAndTenant").mockResolvedValue(current);
    vi.spyOn(ProductRepository.prototype, "deleteByIdAndTenant").mockResolvedValue();

    const response = await request(app)
      .delete("/api/products/507f1f77bcf86cd799439011")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(204);
  });

  it("POST /api/customers should create customer", async () => {
    const customer: CustomerMongoEntity = {
      id: new ObjectId(),
      tenantId: "t-1",
      name: "Carlos",
      phones: ["+5511999999999"],
      emails: ["carlos@example.com"]
    };

    vi.spyOn(CustomerRepository.prototype, "create").mockResolvedValue(customer);

    const response = await request(app)
      .post("/api/customers")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1")
      .send({
        name: "Carlos",
        phones: ["+5511999999999"],
        emails: ["carlos@example.com"]
      });

    expect(response.status).toBe(201);
    expect(response.body.data.name).toBe("Carlos");
  });

  it("GET /api/customers should list customers", async () => {
    const customers: CustomerMongoEntity[] = [
      {
        id: new ObjectId(),
        tenantId: "t-1",
        name: "Carlos",
        phones: ["+5511999999999"],
        emails: ["carlos@example.com"]
      }
    ];

    vi.spyOn(CustomerRepository.prototype, "findAllByTenant").mockResolvedValue(customers);

    const response = await request(app)
      .get("/api/customers")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
  });

  it("GET /api/customers/:id should return customer", async () => {
    const customer: CustomerMongoEntity = {
      id: new ObjectId(),
      tenantId: "t-1",
      name: "Carlos",
      phones: ["+5511999999999"],
      emails: ["carlos@example.com"]
    };

    vi.spyOn(CustomerRepository.prototype, "findByIdAndTenant").mockResolvedValue(customer);

    const response = await request(app)
      .get("/api/customers/507f1f77bcf86cd799439011")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe("Carlos");
  });

  it("PUT /api/customers/:id should update customer", async () => {
    const current: CustomerMongoEntity = {
      id: new ObjectId(),
      tenantId: "t-1",
      name: "Carlos",
      phones: ["+5511999999999"],
      emails: ["carlos@example.com"]
    };

    const updated: CustomerMongoEntity = { ...current, name: "Carlos Jr" };

    vi.spyOn(CustomerRepository.prototype, "findByIdAndTenant").mockResolvedValue(current);
    vi.spyOn(CustomerRepository.prototype, "save").mockResolvedValue(updated);

    const response = await request(app)
      .put("/api/customers/507f1f77bcf86cd799439011")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1")
      .send({ name: "Carlos Jr" });

    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe("Carlos Jr");
  });

  it("DELETE /api/customers/:id should delete customer", async () => {
    const current: CustomerMongoEntity = {
      id: new ObjectId(),
      tenantId: "t-1",
      name: "Carlos",
      phones: ["+5511999999999"],
      emails: ["carlos@example.com"]
    };

    vi.spyOn(CustomerRepository.prototype, "findByIdAndTenant").mockResolvedValue(current);
    vi.spyOn(CustomerRepository.prototype, "deleteByIdAndTenant").mockResolvedValue();

    const response = await request(app)
      .delete("/api/customers/507f1f77bcf86cd799439011")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(204);
  });

  it("POST /api/users should create user", async () => {
    const user: UserPostgresEntity = {
      id: "u-1",
      tenantId: "generated-tenant",
      name: "Carlos",
      email: "carlos@example.com",
      password: "secret",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    vi.spyOn(UserRepository.prototype, "create").mockResolvedValue(user);

    const response = await request(app).post("/api/users").set("Authorization", authHeader()).send({
      name: "Carlos",
      email: "carlos@example.com",
      password: "secret"
    });

    expect(response.status).toBe(201);
    expect(response.body.data.name).toBe("Carlos");
  });

  it("GET /api/users should list users", async () => {
    const users: UserPostgresEntity[] = [
      {
        id: "u-1",
        tenantId: "t-1",
        name: "Carlos",
        email: "carlos@example.com",
        password: "secret",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    vi.spyOn(UserRepository.prototype, "findAllByTenant").mockResolvedValue(users);

    const response = await request(app)
      .get("/api/users")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
  });

  it("GET /api/users/:id should return user", async () => {
    const user: UserPostgresEntity = {
      id: "u-1",
      tenantId: "t-1",
      name: "Carlos",
      email: "carlos@example.com",
      password: "secret",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    vi.spyOn(UserRepository.prototype, "findByIdAndTenant").mockResolvedValue(user);

    const response = await request(app)
      .get("/api/users/u-1")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(200);
    expect(response.body.data.email).toBe("carlos@example.com");
  });

  it("PUT /api/users/:id should update user", async () => {
    const current: UserPostgresEntity = {
      id: "u-1",
      tenantId: "t-1",
      name: "Carlos",
      email: "carlos@example.com",
      password: "secret",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const updated: UserPostgresEntity = { ...current, name: "Carlos E." };

    vi.spyOn(UserRepository.prototype, "findByIdAndTenant").mockResolvedValue(current);
    vi.spyOn(UserRepository.prototype, "save").mockResolvedValue(updated);

    const response = await request(app)
      .put("/api/users/u-1")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1")
      .send({ name: "Carlos E." });

    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe("Carlos E.");
  });

  it("DELETE /api/users/:id should delete user", async () => {
    const current: UserPostgresEntity = {
      id: "u-1",
      tenantId: "t-1",
      name: "Carlos",
      email: "carlos@example.com",
      password: "secret",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    vi.spyOn(UserRepository.prototype, "findByIdAndTenant").mockResolvedValue(current);
    vi.spyOn(UserRepository.prototype, "deleteByIdAndTenant").mockResolvedValue();

    const response = await request(app)
      .delete("/api/users/u-1")
      .set("Authorization", authHeader())
      .set("x-tenant-id", "t-1");

    expect(response.status).toBe(204);
  });
});
