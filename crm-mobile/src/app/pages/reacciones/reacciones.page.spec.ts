import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ReaccionesPage } from './reacciones.page';

describe('ReaccionesPage', () => {
  let component: ReaccionesPage;
  let fixture: ComponentFixture<ReaccionesPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReaccionesPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ReaccionesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
