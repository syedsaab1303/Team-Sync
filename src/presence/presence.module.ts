import { Module } from '@nestjs/common';
import { PresenceService } from './presence.service';
import { PresenceGateway } from './presence.gateway';

@Module({
  providers: [PresenceService, PresenceGateway],
  exports: [PresenceService], // Agar dusre modules use karen to
})
export class PresenceModule {}
