import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigType } from '@nestjs/config';
import config from '../config';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
    
      inject: [config.KEY], 
      useFactory: (configService: ConfigType<typeof config>) => {
        
        const { user, host, name, password, port } = configService.database; 
        return {
          type: 'mysql',
          host,
          port,
          username: user,
          password,
          database: name,
          synchronize: true,
          entities: [__dirname + '/**/*.entity{.ts,.js}'],};
      },
    }),
  ],
  providers: [],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
