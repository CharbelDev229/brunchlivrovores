// Module Kkiapay — Initialisation du SDK officiel pour le backend
import { Global, Module } from '@nestjs/common';
import { kkiapay } from '@kkiapay-org/nodejs-sdk';

export const KKIAPAY_CLIENT = 'KKIAPAY_CLIENT';

@Global()
@Module({
  providers: [
    {
      provide: KKIAPAY_CLIENT,
      useFactory: () => {
        return kkiapay({
          privatekey: process.env.KKIAPAY_PRIVATE_KEY!,
          publickey:  process.env.KKIAPAY_PUBLIC_KEY!,
          secretkey:  process.env.KKIAPAY_SECRET_KEY!,
          sandbox:    process.env.KKIAPAY_SANDBOX === 'true',
        });
      },
    },
  ],
  exports: [KKIAPAY_CLIENT],
})
export class KkiapayModule {}
