import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslateModule],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    template: `
    <div class="app">
      <div class="app__sidebar-wrapper">
        <aside class="sidebar">
          <div class="sidebar__content">
            <div class="sidebar__logo-wrapper">
              <wa-icon name="fa-solid fa-globe" style="font-size: 2rem; color: var(--wa-color-primary-600);"></wa-icon>
              <span class="sidebar__logo-text">{{ 'app.title' | translate }}</span>
            </div>
    
            <!-- Wallet Section -->
            <div class="sidebar__section">{{ 'sidebar.wallet' | translate }}: primary</div>
            <div class="sidebar__actions">
              <a routerLink="/account" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.portfolio' | translate }}
              </a>
              <a routerLink="/send" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.send' | translate }}
              </a>
              <a routerLink="/receive" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.receive' | translate }}
              </a>
              <a routerLink="/domain-manager" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.domainManager' | translate }}
              </a>
            </div>
    
            <!-- Top Level Domains Section -->
            <div class="sidebar__section">{{ 'sidebar.topLevelDomains' | translate }}</div>
            <div class="sidebar__actions">
              <a routerLink="/domains" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.browseDomains' | translate }}
              </a>
              <a routerLink="/bids" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.yourBids' | translate }}
              </a>
              <a routerLink="/watching" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.watching' | translate }}
              </a>
              <a routerLink="/exchange" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.exchange' | translate }}
              </a>
            </div>
    
            <!-- Miscellaneous Section -->
            <div class="sidebar__section">{{ 'sidebar.miscellaneous' | translate }}</div>
            <div class="sidebar__actions">
              <a routerLink="/get-coins" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.claimAirdrop' | translate }}
              </a>
              <a routerLink="/sign-message" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.signMessage' | translate }}
              </a>
              <a routerLink="/verify-message" routerLinkActive="sidebar__action--selected" class="sidebar__action">
                {{ 'sidebar.verifyMessage' | translate }}
              </a>
            </div>
          </div>
    
          <!-- Sidebar Footer -->
          <div class="sidebar__footer">
            <div class="sidebar__footer__row">
              <div class="sidebar__footer__title">{{ 'sidebar.currentHeight' | translate }}</div>
              <div class="sidebar__footer__text">--</div>
            </div>
            <div class="sidebar__footer__row">
              <div class="sidebar__footer__title">{{ 'sidebar.currentHash' | translate }}</div>
              <div class="sidebar__footer__text">--</div>
            </div>
          </div>
        </aside>
      </div>
    
      <div class="app__main-wrapper">
        <!-- Topbar -->
        <header class="topbar">
          <div class="topbar__content">
            <div class="topbar__title">{{pageTitle}}</div>
            <div class="topbar__search">
              <wa-input [placeholder]="'topbar.searchPlaceholder' | translate" size="small" style="min-width: 200px;">
                <input slot="input" />
              </wa-input>
            </div>
            <div class="topbar__sync-status">
              <wa-icon name="fa-solid fa-circle-check" style="color: var(--wa-color-success-600);"></wa-icon>
              <span style="font-size: 0.875rem; margin-left: 0.25rem;">{{ 'topbar.synced' | translate }}</span>
            </div>
            <div class="topbar__settings" (click)="toggleSettingsMenu()">
              <wa-icon name="fa-solid fa-gear"></wa-icon>
              @if (showSettingsMenu) {
                <div class="settings-menu">
                  <div class="settings-menu__info">
                    <div class="settings-menu__row">
                      <div class="settings-menu__label">{{ 'topbar.walletID' | translate }}</div>
                      <div class="settings-menu__value">primary</div>
                    </div>
                    <div class="settings-menu__row">
                      <div class="settings-menu__label">{{ 'topbar.spendableBalance' | translate }}</div>
                      <div class="settings-menu__value">0.00 HNS</div>
                    </div>
                    <div class="settings-menu__row">
                      <div class="settings-menu__label">{{ 'topbar.network' | translate }}</div>
                      <div class="settings-menu__value">main</div>
                    </div>
                  </div>
                  <div class="settings-menu__items">
                    <a routerLink="/settings" (click)="closeSettingsMenu()" class="settings-menu__item">
                      {{ 'topbar.settings' | translate }}
                    </a>
                    <div class="settings-menu__item" (click)="logout()">
                      {{ 'topbar.logout' | translate }}
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </header>
    
        <!-- Main Content -->
        <main class="app__content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
    `,
    styles: [`
    .app { display: flex; height: 100vh; overflow: hidden; }
    .app__sidebar-wrapper { width: 220px; flex-shrink: 0; border-right: 1px solid var(--wa-color-neutral-200, #e5e7eb); }
    .app__main-wrapper { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
    
    .sidebar { display: flex; flex-direction: column; height: 100%; background: var(--wa-color-neutral-50, #fafafa); }
    .sidebar__content { flex: 1; overflow-y: auto; padding: 1rem; }
    .sidebar__logo-wrapper { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; padding: 0.5rem; }
    .sidebar__logo-text { font-size: 1.125rem; font-weight: 600; }
    .sidebar__section { font-size: 0.75rem; font-weight: 600; text-transform: uppercase; color: var(--wa-color-neutral-500, #6b7280); margin: 1rem 0 0.5rem; }
    .sidebar__actions { display: flex; flex-direction: column; gap: 0.25rem; }
    .sidebar__action { display: block; padding: 0.5rem 0.75rem; border-radius: 0.375rem; text-decoration: none; color: var(--wa-color-neutral-700, #374151); font-size: 0.875rem; transition: background 0.15s; }
    .sidebar__action:hover { background: var(--wa-color-neutral-100, #f3f4f6); }
    .sidebar__action--selected { background: var(--wa-color-primary-100, #dbeafe); color: var(--wa-color-primary-700, #1d4ed8); font-weight: 500; }
    .sidebar__footer { padding: 1rem; border-top: 1px solid var(--wa-color-neutral-200, #e5e7eb); background: var(--wa-color-neutral-100, #f3f4f6); }
    .sidebar__footer__row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; font-size: 0.75rem; }
    .sidebar__footer__row:last-child { margin-bottom: 0; }
    .sidebar__footer__title { color: var(--wa-color-neutral-600, #4b5563); font-weight: 500; }
    .sidebar__footer__text { color: var(--wa-color-neutral-900, #111827); font-family: monospace; }
    
    .topbar { border-bottom: 1px solid var(--wa-color-neutral-200, #e5e7eb); background: white; }
    .topbar__content { display: flex; align-items: center; gap: 1rem; padding: 0.75rem 1rem; }
    .topbar__title { font-size: 1.25rem; font-weight: 600; }
    .topbar__search { flex: 1; max-width: 300px; }
    .topbar__sync-status { display: flex; align-items: center; margin-left: auto; }
    .topbar__settings { position: relative; cursor: pointer; padding: 0.5rem; }
    .topbar__settings wa-icon { font-size: 1.25rem; }
    
    .settings-menu { position: absolute; top: 100%; right: 0; margin-top: 0.5rem; width: 240px; background: white; border: 1px solid var(--wa-color-neutral-200, #e5e7eb); border-radius: 0.5rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); z-index: 50; }
    .settings-menu__info { padding: 1rem; border-bottom: 1px solid var(--wa-color-neutral-200, #e5e7eb); }
    .settings-menu__row { display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.875rem; }
    .settings-menu__row:last-child { margin-bottom: 0; }
    .settings-menu__label { color: var(--wa-color-neutral-600, #4b5563); }
    .settings-menu__value { color: var(--wa-color-neutral-900, #111827); font-weight: 500; }
    .settings-menu__items { padding: 0.5rem; }
    .settings-menu__item { display: block; padding: 0.5rem 0.75rem; border-radius: 0.375rem; text-decoration: none; color: var(--wa-color-neutral-700, #374151); font-size: 0.875rem; cursor: pointer; transition: background 0.15s; }
    .settings-menu__item:hover { background: var(--wa-color-neutral-100, #f3f4f6); }
    
    .app__content { flex: 1; overflow-y: auto; padding: 1.5rem; }
  `]
})
export class AppComponent {
  pageTitle = 'Portfolio';
  showSettingsMenu = false;

  constructor(private translate: TranslateService) {
    // Set default language
    this.translate.setDefaultLang('en');
    this.translate.use('en');
  }

  toggleSettingsMenu() {
    this.showSettingsMenu = !this.showSettingsMenu;
  }

  closeSettingsMenu() {
    this.showSettingsMenu = false;
  }

  logout() {
    console.log('Logout clicked');
    this.closeSettingsMenu();
  }
}
