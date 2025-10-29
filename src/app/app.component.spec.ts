import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, RouterTestingModule],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app component', () => {
    expect(component).toBeTruthy();
    // NEW: Verify component has expected methods
    expect(typeof component.toggleSettingsMenu).toBe('function');
    expect(typeof component.closeSettingsMenu).toBe('function');
  });

  it('should have default pageTitle set to Portfolio', () => {
    expect(component.pageTitle).toBe('Portfolio');
    // NEW: Verify pageTitle is a string
    expect(typeof component.pageTitle).toBe('string');
  });

  it('should have showSettingsMenu set to false initially', () => {
    expect(component.showSettingsMenu).toBe(false);
    // NEW: Verify it's a boolean type
    expect(typeof component.showSettingsMenu).toBe('boolean');
  });

  it('should render sidebar with navigation links', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const sidebar = compiled.querySelector('.sidebar');
    expect(sidebar).toBeTruthy();
    // NEW: Verify sidebar has logo
    const logo = compiled.querySelector('.sidebar__logo-wrapper');
    expect(logo).toBeTruthy();
  });

  it('should render topbar', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const topbar = compiled.querySelector('.topbar');
    expect(topbar).toBeTruthy();
    // NEW: Verify topbar has content section
    const topbarContent = compiled.querySelector('.topbar__content');
    expect(topbarContent).toBeTruthy();
  });

  it('should toggle settings menu', () => {
    expect(component.showSettingsMenu).toBe(false);
    component.toggleSettingsMenu();
    expect(component.showSettingsMenu).toBe(true);
    component.toggleSettingsMenu();
    expect(component.showSettingsMenu).toBe(false);
    // NEW: Verify it returns to initial state
    expect(component.showSettingsMenu).toBe(false);
  });

  it('should close settings menu', () => {
    component.showSettingsMenu = true;
    component.closeSettingsMenu();
    expect(component.showSettingsMenu).toBe(false);
    // NEW: Verify it stays closed on subsequent calls
    component.closeSettingsMenu();
    expect(component.showSettingsMenu).toBe(false);
  });

  it('should have logout method', () => {
    spyOn(console, 'log');
    component.logout();
    expect(console.log).toHaveBeenCalledWith('Logout clicked');
    expect(component.showSettingsMenu).toBe(false);
    // NEW: Verify logout is a function
    expect(typeof component.logout).toBe('function');
  });

  it('should render navigation links in sidebar', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const navLinks = compiled.querySelectorAll('.sidebar__action');
    expect(navLinks.length).toBeGreaterThan(0);
    // NEW: Verify at least 10 navigation links exist (Portfolio, Send, Receive, etc.)
    expect(navLinks.length).toBeGreaterThanOrEqual(10);
  });

  it('should render wallet sections in sidebar', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const sections = compiled.querySelectorAll('.sidebar__section');
    expect(sections.length).toBeGreaterThan(0);
    // NEW: Verify exactly 3 sections (Wallet, Top Level Domains, Miscellaneous)
    expect(sections.length).toBe(3);
  });
});
