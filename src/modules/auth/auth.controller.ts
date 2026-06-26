import { Controller, Post, Body, HttpCode, HttpStatus, UsePipes } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { Public } from '../../common/decorators/public.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AuthService } from './auth.service';
import { RegisterSchema, LoginSchema } from './schemas/auth.schema';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import {
  loginBodyExample,
  loginResponseExample,
  registerBodyExample,
  registerResponseExample,
} from './swagger/auth.examples';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @UsePipes(new ZodValidationPipe(RegisterSchema))
  @ApiOperation({ summary: 'Register a new user' })
  @ApiBody({
    type: RegisterDto,
    examples: {
      default: { summary: 'New user', value: registerBodyExample },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'User registered successfully',
    schema: { example: registerResponseExample },
  })
  @ApiResponse({ status: 409, description: 'Email already registered' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  @UsePipes(new ZodValidationPipe(LoginSchema))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login and get JWT token' })
  @ApiBody({
    type: LoginDto,
    examples: {
      admin: { summary: 'Admin user', value: loginBodyExample },
      member: { summary: 'Member user', value: { email: 'member@example.com', password: 'member123' } },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    schema: { example: loginResponseExample },
  })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
