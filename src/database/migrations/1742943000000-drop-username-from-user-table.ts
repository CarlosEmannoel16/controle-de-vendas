import { MigrationInterface, QueryRunner } from "typeorm";

export class DropUsernameFromUserTable1742943000000 implements MigrationInterface {
  name = "DropUsernameFromUserTable1742943000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT IF EXISTS "UQ_user_username"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN IF EXISTS "username"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "username" character varying(80)`
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_user_username" UNIQUE ("username")`
    );
  }
}
