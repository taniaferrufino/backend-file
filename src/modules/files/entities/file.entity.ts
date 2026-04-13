import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('files')
export class FileEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    modelId!: number;

    @Column()
    userId!: number;

    @Column()
    userUpdatedId!: number;

    @Column()
    mime!: string;

    @Column()
    fileName!: string;

    @Column({ nullable: true })
    storageKey?: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt!: Date;
}
