import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeftNavMenu } from './left-nav-menu';

describe('LeftNavMenu', () => {
  let component: LeftNavMenu;
  let fixture: ComponentFixture<LeftNavMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LeftNavMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeftNavMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
