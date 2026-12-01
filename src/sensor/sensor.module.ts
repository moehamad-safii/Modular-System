import { Module } from '@nestjs/common';
import { SensorController } from './infrastructure/sensor/sensor.controller.js';
import { SensorService } from './sensor/sensor.service.js';

@Module({
  controllers: [SensorController],
  providers: [SensorService]
})
export class SensorModule {}
