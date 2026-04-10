import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddRefreshTokenToSessions1742942000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      "sessions",
      new TableColumn({
        name: "refreshTokenId",
        type: "varchar",
        length: "255",
        isUnique: true,
        isNullable: true
      })
    );

    await queryRunner.addColumn(
      "sessions",
      new TableColumn({
        name: "refreshExpiresAt",
        type: "timestamptz",
        isNullable: true
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn("sessions", "refreshExpiresAt");
    await queryRunner.dropColumn("sessions", "refreshTokenId");
  }
}
