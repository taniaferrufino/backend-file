
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { FileEntity } from '../entities/file.entity';


@Injectable()
export class FilesService {
    constructor(
        @InjectRepository(FileEntity)
        private readonly filesRepository: Repository<FileEntity>,
    ) { }

    create(createFileDto: any) {
        const file = this.filesRepository.create(createFileDto);

        return this.filesRepository.save(file);
    }

    findAll(filters: any) {
        const where: FindOptionsWhere<FileEntity> = {};

        if (filters.modelId !== undefined) {
            where.modelId = filters.modelId;
        }

        if (filters.userId !== undefined) {
            where.userId = filters.userId;
        }

        if (filters.mime !== undefined) {
            where.mime = filters.mime;
        }

        return this.filesRepository.find({
            where,
            order: {
                createdAt: 'DESC',
            },
        });
    }

    async findOne(id: number) {
        const file = await this.filesRepository.findOne({
            where: { id },
        });

        if (!file) {
            throw new NotFoundException(`File with id ${id} was not found`);
        }

        return file;
    }

    async update(id: number, updateFileDto: any) {
        const file = await this.findOne(id);

        Object.assign(file, updateFileDto);

        return this.filesRepository.save(file);
    }

    async remove(id: number) {
        const file = await this.findOne(id);

        await this.filesRepository.remove(file);

        return {
            deleted: true,
            id,
        };
    }
}