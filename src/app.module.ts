import { Module } from '@nestjs/common';

import { AuthModule } from './auth/auth.module';
import { OnboardingModule } from './onboarding/onboarding.module';
import { AvailabilityModule } from './availability/availability.module';

@Module({
  imports: [
    AuthModule,
    OnboardingModule,
    AvailabilityModule,
  ],
})
export class AppModule {}