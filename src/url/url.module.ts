import { Module } from '@nestjs/common';
import { UrlService } from './url.service';
import { UrlController } from './url.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Url } from './url.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Url])], //imports the TypeOrmModule and registers the Url entity with it, allowing the UrlService to interact with the database through the Url entity
  providers: [UrlService],
  controllers: [UrlController]
})
export class UrlModule {}
