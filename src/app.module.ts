import { Module } from '@nestjs/common';
import { ConfigModule } from '@palki/config';
import { LoggerModule } from '@palki/logger';
import { KafkaConsumerService, KafkaProducerService } from '@palki/messaging';
import { MessageSignerService } from '@palki/messaging';
import { AdminConsumer } from './consumers/admin.consumer';

@Module({
  imports: [ConfigModule, LoggerModule],
  providers: [KafkaConsumerService, KafkaProducerService, MessageSignerService, AdminConsumer],
})
export class AppModule {}
