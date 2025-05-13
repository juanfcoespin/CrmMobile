import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NotificationPageRoutingModule } from './notification-routing.module';
import { NotificationPage } from './notification.page';
import { CacheOrdersComponent } from 'src/app/components/cache-orders/cache-orders.component';
import { CacheItemsComponent } from 'src/app/components/cache-items/cache-items.component';
import { ServerNotificationComponent } from 'src/app/components/server-notification/server-notification.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NotificationPageRoutingModule
  ],
  declarations: [NotificationPage, CacheOrdersComponent, ServerNotificationComponent, CacheItemsComponent]
})
export class NotificationPageModule {}
