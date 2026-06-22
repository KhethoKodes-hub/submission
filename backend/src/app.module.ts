import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ContactModule } from './contact/contact.module';
import { appConfig } from './common/config/app.config';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: appConfig.throttleTtlMs,
        limit: appConfig.throttleLimit,
      },
    ]),
    ContactModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
