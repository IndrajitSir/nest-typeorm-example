import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

/**
 * Example-owned entity mirroring the organization's existing table.
 * The library never defines or owns these entities.
 */
@Entity("role_base_access_mapping")
export class RoleBaseAccessMapping {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "user_id" })
  userId: number;

  @Column({ name: "role_id" })
  roleId: string;
}
