import {
  MiddlewareConsumer,
  Module,
  NestModule,
} from "@nestjs/common";

import { AuthorizationModule } from "@indrajitsir/nest-auth-core";

import {
  AuthorizationSqlModule,
  SqlAuthorizationProvider,
} from "@indrajitsir/nest-auth-sql-adapter";

import { MockAuthMiddleware } from "./auth/mock-auth.middleware";

import { dataSource } from "./data-source";

import { DatabaseModule } from "./database/database.module";

import { EmployeeModule } from "./employee/employee.module";

@Module({
  imports: [
    DatabaseModule,

    AuthorizationModule.forRoot({
      provider: SqlAuthorizationProvider,
      global: true,
    }),

    AuthorizationSqlModule.forRoot({
      dataSource,

      schema: {
        roleMapping: {
          table: "role_base_access_mapping",
          userIdColumn: "user_id",
          roleIdColumn: "role_id",
        },

        permission: {
          table: "mapping_access",
          roleIdColumn: "role_id",
          resourceColumn: "table_name",

          permissions: {
            CREATE: "create_update",
            UPDATE: "create_update",
            READ: "read",
            DELETE: "delete",
            ACTIVATE: "activate_deactivate",
            DEACTIVATE: "activate_deactivate",
          },
        },
      },
    }),

    EmployeeModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(MockAuthMiddleware)
      .forRoutes("*");
  }
}
