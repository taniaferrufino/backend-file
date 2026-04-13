import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
    ParseIntPipe,
} from '@nestjs/common';
// DTOs removed per user request
import { FilesService } from '../services/files.service';

@Controller('files')
export class FilesController {
    constructor(private readonly filesService: FilesService) { }

    @Post()
    create(@Body() createFileDto: any) {
        return this.filesService.create(createFileDto);
    }

    @Get()
    findAll(@Query() filters: any) {
        return this.filesService.findAll(filters);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.filesService.findOne(id);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateFileDto: any,
    ) {
        return this.filesService.update(id, updateFileDto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.filesService.remove(id);
    }
}
