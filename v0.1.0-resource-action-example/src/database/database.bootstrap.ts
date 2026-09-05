import { Inject, Injectable, OnModuleInit } from "@nestjs/common";

import { DataSource } from "typeorm";

import { MappingAccess } from "../entities/mapping-access.entity";

import { RoleBaseAccessMapping } from "../entities/role-base-access-mapping.entity";

/**
 * Demo bootstrap: initializes the in-memory database and seeds the two
 * authorization tables. A real organization already has these tables.
 */
@Injectable()
export class DatabaseBootstrap implements OnModuleInit {
  constructor(
    @Inject(DataSource) private readonly dataSource: DataSource,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.dataSource.initialize();

    await this.seed();
  }

  private async seed(): Promise<void> {
    const roleMappings = this.dataSource.getRepository(RoleBaseAccessMapping);

    const permissions = this.dataSource.getRepository(MappingAccess);

    await roleMappings.save([
      { userId: 101, roleId: "ADMIN" },
      { userId: 102, roleId: "HR" },
    ]);

    await permissions.save([
      {
        roleId: "ADMIN",
        tableName: "employee",
        createUpdate: true,
        read: true,
        activateDeactivate: true,
        canDelete: true,
      },
      {
        roleId: "HR",
        tableName: "employee",
        createUpdate: true,
        read: false,
        activateDeactivate: true,
        canDelete: true,
      },
    ]);
  }
}
