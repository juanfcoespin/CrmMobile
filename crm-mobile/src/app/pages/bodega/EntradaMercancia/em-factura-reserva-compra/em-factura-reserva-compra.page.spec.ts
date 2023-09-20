import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { EMFacturaReservaCompraPage } from './em-factura-reserva-compra.page';

describe('EMFacturaReservaCompraPage', () => {
  let component: EMFacturaReservaCompraPage;
  let fixture: ComponentFixture<EMFacturaReservaCompraPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ EMFacturaReservaCompraPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(EMFacturaReservaCompraPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
