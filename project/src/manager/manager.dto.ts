import { IsString, MaxLength, IsInt, Min, IsOptional } from 'class-validator';

export class ManagerDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsInt()
  @Min(0)
  age: number;

  @IsOptional()
  status?: 'active' | 'inactive';
}
