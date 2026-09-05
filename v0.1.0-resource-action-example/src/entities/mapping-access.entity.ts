import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

/**
 * Example-owned entity mirroring the organization's existing permission table.
 * Column names match the AuthorizationSchema configured in `app.module.ts`.
 */
@Entity("mapping_access")
export class MappingAccess {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "role_id" })
  roleId: string;

  @Column({ name: "table_name" })
  tableName: string;

  @Column({ name: "create_update" })
  createUpdate: boolean;

  @Column()
  read: boolean;

  @Column({ name: "activate_deactivate" })
  activateDeactivate: boolean;

  @Column({ name: "delete" })
  canDelete: boolean;
}
