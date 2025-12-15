import { Module } from '@nestjs/common';
import { SpacesController } from './spaces.controller';
import { SpacesService } from './spaces.service';
import { SpacesConsumer } from './spaces.consumer';
import { IdempotencyModule } from '../idempotency/idempotency.module';

@Module({
  imports: [IdempotencyModule],
  controllers: [SpacesController],
  providers: [SpacesService, SpacesConsumer],
  exports: [SpacesService],
})
export class SpacesModule {}