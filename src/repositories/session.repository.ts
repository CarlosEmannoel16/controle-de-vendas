import { IsNull, Repository, MoreThan } from "typeorm";
import { SessionPostgresEntity } from "../database/entities/postgres/session.postgres.entity";
import { postgresDataSource } from "../database/postgres-data-source";

export class SessionRepository {
  private get repository(): Repository<SessionPostgresEntity> {
    return postgresDataSource.getRepository(SessionPostgresEntity);
  }

  async create(data: Partial<SessionPostgresEntity>): Promise<SessionPostgresEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async findActiveByTokenId(tokenId: string): Promise<SessionPostgresEntity | null> {
    return this.repository.findOne({
      where: {
        tokenId,
        revokedAt: IsNull()
      }
    });
  }

  async revokeByTokenId(tokenId: string): Promise<void> {
    await this.repository.update(
      {
        tokenId,
        revokedAt: IsNull()
      },
      {
        revokedAt: new Date()
      }
    );
  }

  async findActiveByTenantIdAndIp(
    tenantId: string,
    ipAddress: string | null
  ): Promise<SessionPostgresEntity | null> {
    const where: any = {
      tenantId,
      revokedAt: IsNull()
    };

    if (ipAddress === null) {
      where.ipAddress = IsNull();
    } else {
      where.ipAddress = ipAddress;
    }

    return this.repository.findOne({ where });
  }

  async findActiveByRefreshTokenId(
    refreshTokenId: string
  ): Promise<SessionPostgresEntity | null> {
    return this.repository.findOne({
      where: {
        refreshTokenId,
        revokedAt: IsNull(),
        refreshExpiresAt: MoreThan(new Date())
      }
    });
  }
}
