import { DataSource } from "typeorm";

import { MappingAccess } from "./entities/mapping-access.entity";

import { RoleBaseAccessMapping } from "./entities/role-base-access-mapping.entity";

/**
 * A single shared DataSource instance.
 *
 * The same instance is passed to both `AuthorizationSqlModule.forRoot` and the
 * example's own `DatabaseModule`. With `:memory:` sqlite the database lives per
 * connection, so sharing one instance guarantees the authorization queries and
 * the seed data see the same tables.
 */
export const dataSource = new DataSource({
  type: "sqlite",
  database: ":memory:",
  entities: [RoleBaseAccessMapping, MappingAccess],
  synchronize: true,
});
