import { createZodDto } from 'nestjs-zod';
import { RegisterSchema, LoginSchema } from '../schemas/auth.schema';

export class RegisterDto extends createZodDto(RegisterSchema) {}
export class LoginDto extends createZodDto(LoginSchema) {}
