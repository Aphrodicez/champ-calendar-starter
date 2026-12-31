import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Length, MaxLength } from 'class-validator';

// DTO = รูปร่างของข้อมูลที่ยอมรับจาก request
// ValidationPipe ตรวจตามนี้ก่อนถึง Controller (ผิดได้ 400 อัตโนมัติ)
export class CreateNoteDto {
  @ApiProperty({ example: 'Review my calendar', minLength: 1, maxLength: 100 })
  @IsString()
  @Length(1, 100)
  title: string;

  @ApiPropertyOptional({ example: 'Check Friday appointments', maxLength: 1000 })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  body?: string;
}
