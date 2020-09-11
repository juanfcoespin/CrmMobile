import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ConfigVendorPage } from './config-vendor.page';

describe('ConfigVendorPage', () => {
  let component: ConfigVendorPage;
  let fixture: ComponentFixture<ConfigVendorPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConfigVendorPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigVendorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
