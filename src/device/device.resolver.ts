import { Resolver, Query, Args } from '@nestjs/graphql';
import { DeviceService } from './device.service';

@Resolver('Device')
export class DeviceResolver {
  constructor(private deviceService: DeviceService) {}

  @Query('devices')
  async getDevices(
    @Args('input') input: any, // можно потом типизировать через graphql.ts
  ) {
    return this.deviceService.findAll({
      page: input.page || 1,
      limit: input.limit || 9,
      ...input,
    });
  }
}
