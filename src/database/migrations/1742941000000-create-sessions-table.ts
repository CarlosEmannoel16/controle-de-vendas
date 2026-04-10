import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSessionsTable1742941000000 implements MigrationInterface {
  name = "CreateSessionsTable1742941000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sessions" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "tenantId" character varying(36) NOT NULL,
        "tokenId" character varying(255) NOT NULL,
        "ipAddress" character varying(45),
        "userAgent" character varying(255),
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "expiresAt" TIMESTAMPTZ NOT NULL,
        "revokedAt" TIMESTAMPTZ,
        CONSTRAINT "PK_sessions_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_sessions_tokenId" UNIQUE ("tokenId"),
        CONSTRAINT "FK_sessions_userId_user_id" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_sessions_userId" ON "sessions" ("userId")`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_sessions_userId"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "sessions"`);
  }
}
