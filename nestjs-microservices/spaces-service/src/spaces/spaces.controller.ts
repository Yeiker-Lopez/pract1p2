import { Controller, Get, Post, Body, Param, Put, Delete, Logger } from '@nestjs/common';
import { SpacesService } from './spaces.service';
import { CreateSpaceDto } from './dto/create-space.dto';
import { UpdateSpaceDto } from './dto/update-space.dto';
import { Space } from './entities/space.entity';
import { IdempotencyService } from '../idempotency/idempotency.service';

@Controller('spaces')
export class SpacesController {
  private readonly logger = new Logger(SpacesController.name);

  constructor(
    private readonly spacesService: SpacesService,
    private readonly idempotencyService: IdempotencyService,
  ) {}

  @Post()
  create(@Body() createSpaceDto: CreateSpaceDto): Space {
    this.logger.log(`Creando espacio: ${createSpaceDto.name}`);
    return this.spacesService.create(createSpaceDto);
  }

  @Get()
  findAll(): Space[] {
    this.logger.log('Obteniendo todos los espacios');
    return this.spacesService.findAll();
  }

  @Get('metrics')
  getMetrics(): any {
    this.logger.log('Obteniendo métricas de idempotencia');
    return this.idempotencyService.getMetrics();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Space {
    const spaceId = parseInt(id, 10);
    if (isNaN(spaceId)) {
      throw new Error('ID inválido');
    }
    this.logger.log(`Obteniendo espacio con ID: ${spaceId}`);
    return this.spacesService.findOne(spaceId);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateSpaceDto: UpdateSpaceDto,
  ): Space {
    const spaceId = parseInt(id, 10);
    if (isNaN(spaceId)) {
      throw new Error('ID inválido');
    }
    this.logger.log(`Actualizando espacio con ID: ${spaceId}`);
    return this.spacesService.update(spaceId, updateSpaceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    const spaceId = parseInt(id, 10);
    if (isNaN(spaceId)) {
      throw new Error('ID inválido');
    }
    this.logger.log(`Eliminando espacio con ID: ${spaceId}`);
    this.spacesService.remove(spaceId);
    return { message: `Espacio ${spaceId} eliminado correctamente` };
  }
}