# v0.1.0-resource-action-example

The **v0.1.0** example: resource/action authorization against the **published
`0.1.0` release** of `@indrajitsir/nest-auth-core` and
`@indrajitsir/nest-auth-sql-adapter` (pinned exactly, installed from the npm
registry — a completely separate implementation from the v0.2.0 RBAC example
in `../v0.2.0-rbac-example`).

The v0.1.0 model asks:

> Does this user's role grant `action` permission for `resource`?

```ts
@Authorization({ resource: "employee", action: "READ" })
```

The database is created and seeded at startup with the two authorization tables:

```text
role_base_access_mapping (user_id, role_id)
mapping_access           (role_id, table_name, create_update, read, activate_deactivate, delete)
```

Seeded data:

| user | role | permissions on `employee` |
| --- | --- | --- |
| 101 | ADMIN | read ✅, create/update ✅, delete ✅ |
| 102 | HR | read ❌, create/update ✅, delete ✅ |

## Run

```bash
npm install          # from the repository root (installs workspaces)
npm run start:example:v0.1.0
```

> Uses the published `0.1.0` packages, so nothing needs to be built first.

## Try it

Authentication is mocked: send an `x-user-id` header to pick the user (defaults to `101`).

```bash
# ADMIN (101) can read employees -> 200
curl -H "x-user-id: 101" http://localhost:3000/employees

# HR (102) cannot read employees -> 403 Forbidden
curl -H "x-user-id: 102" http://localhost:3000/employees

# HR (102) can create employees (create_update = true) -> 201
curl -X POST -H "x-user-id: 102" -H "Content-Type: application/json" \
  -d '{"name":"Katherine Johnson"}' http://localhost:3000/employees

# HR (102) can delete employees (delete = true) -> 200
curl -X DELETE -H "x-user-id: 102" http://localhost:3000/employees/1

# unknown user (no permissions) is denied everywhere
curl -H "x-user-id: 999" http://localhost:3000/employees
```

## How it is wired

```ts
AuthorizationModule.forRoot({ provider: SqlAuthorizationProvider, global: true }),
AuthorizationSqlModule.forRoot({ dataSource, schema }),
```

with the v0.1.0 schema — `roleMapping` + `permission` (action → permission
column):

```ts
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
}
```

Controllers declare their requirement with
`@Authorization({ resource, action })` and `@UseGuards(AuthorizationGuard)` —
no SQL in the controller.

## Migrating to v0.2.0

See `../v0.2.0-rbac-example` for the role-based API
(`@Authorization("ADMIN", "HR_MANAGER")`) and
`docs/README_V0.2.0_RBAC.md` for the migration notes.
