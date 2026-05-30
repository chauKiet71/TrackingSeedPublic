import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { TrackingLink } from '../../tracking-links/entities/tracking-link.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, name: 'employee_code' })
  employeeCode: string;

  @Column({ name: 'full_name' })
  fullName: string;

  @Column()
  passwordHash: string;

  @Column({ default: 'employee' })
  role: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => TrackingLink, (link) => link.employee)
  trackingLinks: TrackingLink[];
}
