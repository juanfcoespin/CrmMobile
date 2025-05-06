import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { MoverArticuloDePesajePage } from './mover-articulo-de-pesaje.page';

describe('MoverArticuloDePesajePage', () => {
  let component: MoverArticuloDePesajePage;
  let fixture: ComponentFixture<MoverArticuloDePesajePage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ MoverArticuloDePesajePage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(MoverArticuloDePesajePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
