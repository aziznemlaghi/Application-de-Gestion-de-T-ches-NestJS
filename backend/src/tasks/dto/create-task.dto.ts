import { IsString, IsEnum, IsOptional, IsDateString, IsInt, Min, Max } from 'class-validator';
import { TaskStatus } from '../task.entity';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;

  @IsDateString()
  @IsOptional()
  dueDate?: Date;

  @IsInt()
  @Min(1)
  @Max(5)
  @IsOptional()
  priority?: number;
}
