import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PhonePipe implements PipeTransform {
  transform(value: any) {
    if (isNaN(value)) {
      throw new BadRequestException('Phone number must be numeric');
    }
    return Number(value);
  }
}
