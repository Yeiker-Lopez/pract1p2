import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateSpaceDto } from './dto/create-space.dto';
import { UpdateSpaceDto } from './dto/update-space.dto';
import { Space } from './entities/space.entity';

@Injectable()
export class SpacesService {
  private spaces: Space[] = [];
  private idCounter = 1;

  create(createSpaceDto: CreateSpaceDto): Space {
    this.validateSpaceData(createSpaceDto);

    const now = new Date();
    const newSpace: Space = {
      id: this.idCounter++,
      name: createSpaceDto.name,
      location: createSpaceDto.location || '',
      capacity: createSpaceDto.capacity,
      description: createSpaceDto.description || '',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    this.spaces.push(newSpace);
    return newSpace;
  }

  findAll(): Space[] {
    return [...this.spaces];
  }

  findOne(id: number): Space {
    const space = this.spaces.find(s => s.id === id);
    if (!space) {
      throw new NotFoundException(`Espacio con ID ${id} no encontrado`);
    }
    return space;
  }

  update(id: number, updateSpaceDto: UpdateSpaceDto): Space {
    const space = this.findOne(id);
    this.validateSpaceData(updateSpaceDto);

    const updatedSpace: Space = {
      ...space,
      name: updateSpaceDto.name || space.name,
      location: updateSpaceDto.location || space.location,
      capacity: updateSpaceDto.capacity ?? space.capacity,
      description: updateSpaceDto.description || space.description,
      updatedAt: new Date().toISOString(),
      createdAt: space.createdAt,
      id: space.id,
    };

    const index = this.spaces.findIndex(s => s.id === id);
    this.spaces[index] = updatedSpace;

    return updatedSpace;
  }

  remove(id: number): void {
    const initialLength = this.spaces.length;
    this.spaces = this.spaces.filter(s => s.id !== id);

    if (this.spaces.length === initialLength) {
      throw new NotFoundException(`Espacio con ID ${id} no encontrado`);
    }
  }

  async applyReservation(payload: any): Promise<void> {
    if (!payload) {
      throw new BadRequestException('Payload de reservación requerido');
    }

    const spaceId = this.extractSpaceId(payload);
    if (!spaceId) {
      throw new BadRequestException(
        'ID de espacio (espacioId o spaceId) requerido en el payload'
      );
    }

    const space = this.findOne(spaceId);

    if (!this.isValidCapacity(space.capacity)) {
      throw new BadRequestException('Capacidad inválida para el espacio');
    }

    if (space.capacity <= 0) {
      throw new BadRequestException(
        `Espacio ${spaceId} sin capacidad disponible`
      );
    }

    space.capacity -= 1;
  }

  private validateSpaceData(data: any): void {
    if (!data.name || data.name.trim().length === 0) {
      throw new BadRequestException('El nombre del espacio es requerido');
    }

    if (data.capacity !== undefined && !this.isValidCapacity(data.capacity)) {
      throw new BadRequestException('La capacidad debe ser un número positivo');
    }
  }

  private extractSpaceId(payload: any): number | undefined {
    const id = payload?.espacioId ?? payload?.spaceId;
    return id ? Number(id) : undefined;
  }

  private isValidCapacity(capacity: any): boolean {
    return typeof capacity === 'number' && capacity >= 0 && Number.isInteger(capacity);
  }
}