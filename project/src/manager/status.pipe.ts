import { PipeTransform, BadRequestException } from '@nestjs/common';

export class StatusPipe implements PipeTransform {
  transform(value: any) {
    const valid = ['active', 'inactive'];

    if (!valid.includes(value)) {
      throw new BadRequestException(
        "Status must be 'active' or 'inactive'"
      );
    }

    return value;
  }
}
