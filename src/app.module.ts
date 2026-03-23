import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './server/db/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { CoreModule } from './modules/core/core.module';
import { GroupsModule } from './modules/groups/groups.module';
import { FinanceModule } from './modules/finance/finance.module';
import { EventsModule } from './modules/events/events.module';
import { AttributesModule } from './modules/attributes/attributes.module';
import { RbacModule } from './modules/rbac/rbac.module';
import { MenuModule } from './modules/menu/menu.module';
import { AccessoriesModule } from './modules/accessories/accessories.module';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    CoreModule,
    GroupsModule,
    FinanceModule,
    EventsModule,
    AttributesModule,
    RbacModule,
    MenuModule,
    AccessoriesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
