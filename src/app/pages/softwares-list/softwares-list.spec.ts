import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwaresList } from './softwares-list';

describe('SoftwaresList', () => {
  let component: SoftwaresList;
  let fixture: ComponentFixture<SoftwaresList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoftwaresList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoftwaresList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
