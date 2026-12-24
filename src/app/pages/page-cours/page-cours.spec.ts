import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageCours } from './page-cours';

describe('PageCours', () => {
  let component: PageCours;
  let fixture: ComponentFixture<PageCours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageCours],
    }).compileComponents();

    fixture = TestBed.createComponent(PageCours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
