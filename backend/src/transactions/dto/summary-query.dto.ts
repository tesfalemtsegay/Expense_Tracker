import { IsDateString, IsEnum, IsOptional } from 'class-validator';
import { TransactionType } from '@prisma/client';

export class SummaryQueryDto {
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsEnum(TransactionType)
  type?: TransactionType;
}
