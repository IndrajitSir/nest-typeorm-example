import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

/**
 * Example-owned entity mirroring the organization's existing role table.
 * Column names match the `role` section of the AuthorizationSchema
 * configured in `app.module.ts`.
 */
@Entity("mapping_access")
export class MappingAccess {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "role_id" })
  roleId: number;

  @Column({ name: "role_name" })
  roleName: string;
}
