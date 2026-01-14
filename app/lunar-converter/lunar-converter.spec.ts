import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LunarConverterComponent } from './lunar-converter';

describe('LunarConverterComponent', () => {
  let component: LunarConverterComponent;
  let fixture: ComponentFixture<LunarConverterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LunarConverterComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LunarConverterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
