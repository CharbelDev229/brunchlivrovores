// Contrôleur d'authentification — Login + Register + Gestion des comptes
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { AuthService, type AgentRole } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { AdminGuard } from './admin.guard';

// ─── DTOs ─────────────────────────────────────────────────────────────────────

class LoginDto {
  @IsString()
  @IsNotEmpty()
  agentId: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

class RegisterDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsEnum(['admin', 'agent'])
  role?: AgentRole;
}

class ToggleStatusDto {
  is_active: boolean;
}

// ─── Contrôleur ──────────────────────────────────────────────────────────────

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /auth/login
   * [PUBLIC] Authentifie un admin/agent et retourne un JWT.
   */
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.agentId, dto.password);
  }

  /**
   * POST /auth/register
   * [🔒 ADMIN] Crée un nouveau compte admin ou agent.
   */
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(JwtAuthGuard, AdminGuard)
  register(@Body() dto: RegisterDto) {
    return this.authService.register({
      username: dto.username,
      password: dto.password,
      name:     dto.name,
      role:     dto.role ?? 'admin',
    });
  }

  /**
   * GET /auth/admins
   * [🔒 ADMIN] Liste tous les comptes (sans les mots de passe).
   */
  @Get('admins')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard, AdminGuard)
  listAdmins() {
    return this.authService.listAdmins();
  }

  /**
   * PATCH /auth/admins/:id/status
   * [🔒 ADMIN] Active ou désactive un compte.
   */
  @Patch('admins/:id/status')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard, AdminGuard)
  toggleStatus(@Param('id') id: string, @Body() dto: ToggleStatusDto) {
    return this.authService.toggleAdminStatus(id, dto.is_active);
  }
}
