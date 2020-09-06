import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SyncCatalogsPage } from './sync-catalogs.page';

describe('SyncCatalogsPage', () => {
  let component: SyncCatalogsPage;
  let fixture: ComponentFixture<SyncCatalogsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SyncCatalogsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SyncCatalogsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
