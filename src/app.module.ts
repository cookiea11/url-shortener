//connection between application and database
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Url } from './url/url.entity';
import { UrlModule } from './url/url.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({ //establishes a connection to the database
      type: 'better-sqlite3', //type of database being used, in this case SQLite
      database: 'URL.sqlite', //name of the database file, in this case URL.sqlite
      entities: [Url],//array of all entities to be used in the project
      synchronize: true, //automatically syncs database tables with your entity and updates the tables each time you run the code, useful for development but not recommended for production
    }),
    UrlModule,],
  controllers: [],
  providers: [],
})
export class AppModule {}
