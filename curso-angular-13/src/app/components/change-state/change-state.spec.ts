import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChangeState } from './change-state';

describe('ChangeState', () => {
  let component: ChangeState;
  let fixture: ComponentFixture<ChangeState>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeState],
    }).compileComponents();

    fixture = TestBed.createComponent(ChangeState);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
