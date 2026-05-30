import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { FormSubmission } from '../../form/entities/form-submission.entity';

@Entity('tracking_links')
export class TrackingLink {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'link_code' })
  linkCode: string;

  @Column({ name: 'drive_url' })
  driveUrl: string;

  @Column({ default: 0, name: 'page_views' })
  pageViews: number;

  @Column({ default: 0, name: 'download_clicks' })
  downloadClicks: number;

  @Column({ name: 'employee_id' })
  employeeId: number;

  @ManyToOne(() => User, (user) => user.trackingLinks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: User;

  @OneToMany(() => FormSubmission, (submission) => submission.trackingLink)
  submissions: FormSubmission[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
