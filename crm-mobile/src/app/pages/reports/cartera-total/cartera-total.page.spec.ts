import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { CarteraTotalPage } from './cartera-total.page';

describe('CarteraTotalPage', () => {
  let component: CarteraTotalPage;
  let fixture: ComponentFixture<CarteraTotalPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CarteraTotalPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(CarteraTotalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
