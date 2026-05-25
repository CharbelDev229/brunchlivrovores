// Stratégie JWT Passport — Valide le Bearer token sur les routes protégées
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // Extrait le token depuis le header: Authorization: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'fallback-secret-change-in-prod',
    });
  }

  /**
   * Appelé automatiquement par Passport après validation de la signature.
   * Le résultat est injecté dans req.user.
   */
  async validate(payload: JwtPayload) {
    if (!payload?.sub || !payload?.role) {
      throw new UnauthorizedException('Token malformé');
    }
    return { agentId: payload.sub, name: payload.name, role: payload.role };
  }
}
