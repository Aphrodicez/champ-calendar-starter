import { IsOptional, IsString, Length, MaxLength } from 'class-validator';

// DTO = รูปร่างของข้อมูลที่ยอมรับจาก request
// ValidationPipe ตรวจตามนี้ก่อนถึง Controller (ผิดได้ 400 อัตโนมัติ)
export class CreateNoteDto {
  @IsString()
  @Length(1, 100)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  body?: string;
}
