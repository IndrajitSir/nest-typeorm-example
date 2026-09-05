# v0.2.0-rbac-example

The **v0.2.0** example: role-based authorization wired into a real NestJS
application with a TypeORM **sqlite in-memory** database, running against the
current workspace packages (`@indrajitsir/nest-auth-core` / `-sql-adapter`,
v0.2.0). It is completely separate from the v0.1.0 example in
`../v0.1.0-resource-action-example`.

The database is created and seeded at startup with the two authorization tables:

```text
role_base_access_mapping (user_id, role_id)   -- who the user is
mapping_access           (role_id, role_name) -- what the role is called
```

Seeded data:

| user_id | role_id | role_name   |
| ------- | ------- | ----------- |
| 101     | 1       | ADMIN       |
| 102     | 2       | HR_MANAGER  |
| 103     | 3       | EMPLOYEE    |

## Run

```bash
npm install          # from the repository root (installs workspaces)
npm run build        # compile @indrajitsir/nest-auth-core and @indrajitsir/nest-auth-sql-adapter
npm run start:example
```

## Try it

Authentication is mocked: send an `x-user-id` header to pick the user (defaults to `101`).

```bash
# ADMIN (101) can read employees -> 200
curl -H "x-user-id: 101" http://localhost:3000/employees

# HR_MANAGER (102) can read employees -> 200
curl -H "x-user-id: 102" http://localhost:3000/employees

# EMPLOYEE (103) cannot read employees -> 403 Forbidden
curl -H "x-user-id: 103" http://localhost:3000/employees

# HR_MANAGER (102) cannot delete employees (only ADMIN) -> 403 Forbidden
curl -X DELETE -H "x-user-id: 102" http://localhost:3000/employees/1

# ADMIN (101) can create employees -> 201
curl -X POST -H "x-user-id: 101" -H "Content-Type: application/json" \
  -d '{"name":"Katherine Johnson"}' http://localhost:3000/employees

# unknown user (no roles) is denied everywhere
curl -H "x-user-id: 999" http://localhost:3000/employees
```

## How it is wired

```ts
AuthorizationModule.forRoot({ provider: SqlAuthorizationProvider, global: true }),
AuthorizationSqlModule.forRoot({ dataSource, schema }),
```

The same `DataSource` instance is shared with the app so the in-memory database
and the authorization queries see the same tables. Controllers declare their
requirement with `@Authorization("ADMIN", "HR_MANAGER")` and
`@UseGuards(AuthorizationGuard)` — no SQL in the controller.

The library resolves `user_id → role_id → role_name` through the configurable
schema and allows the request when the user's role(s) intersect the roles
declared on the endpoint. Multiple roles mean **OR**:
`@Authorization("ADMIN", "HR_MANAGER")` allows either role.
