import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VistaMatrix } from './vista-matrix';

describe('VistaMatrix', () => {
  let component: VistaMatrix;
  let fixture: ComponentFixture<VistaMatrix>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VistaMatrix],
    }).compileComponents();

    fixture = TestBed.createComponent(VistaMatrix);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
