import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { OrderSendedPage } from './order-sended.page';

describe('OrderSendedPage', () => {
  let component: OrderSendedPage;
  let fixture: ComponentFixture<OrderSendedPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OrderSendedPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(OrderSendedPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
