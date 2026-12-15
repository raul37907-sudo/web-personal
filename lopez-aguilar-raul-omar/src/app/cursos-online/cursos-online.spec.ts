import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CursosOnline } from './cursos-online';

describe('CursosOnline', () => {
  let component: CursosOnline;
  let fixture: ComponentFixture<CursosOnline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CursosOnline],
    }).compileComponents();

    fixture = TestBed.createComponent(CursosOnline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
