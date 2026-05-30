import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TrackingLink } from '../../tracking-links/entities/tracking-link.entity';

@Entity('form_submissions')
export class FormSubmission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'full_name' })
  fullName: string;

  @Column()
  phone: string;

  @Column({ name: 'studied_chinese' })
  studiedChinese: boolean;

  @Column({ name: 'tracking_link_id' })
  trackingLinkId: number;

  @ManyToOne(() => TrackingLink, (link) => link.submissions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tracking_link_id' })
  trackingLink: TrackingLink;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
