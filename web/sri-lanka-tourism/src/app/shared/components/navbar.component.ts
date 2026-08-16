import { Component, HostListener, computed, inject, signal } from "@angular/core";
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";
import { filter } from "rxjs/operators";
@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `<header
    class="fixed inset-x-0 top-0 z-50 transition duration-300"
    [class.bg-cream/95]="showSolidNav()"
    [class.shadow-soft]="showSolidNav()"
  >
    <nav class="container-page flex h-20 items-center justify-between">
      <a
        routerLink="/"
        class="display text-2xl font-semibold"
        [class.text-white]="!showSolidNav()"
        [class.text-ocean]="showSolidNav()"
        aria-label="Serendipity Sri Lanka home"
        >serendipity<span class="text-terracotta">.</span></a
      >
      <div class="hidden items-center gap-7 lg:flex">
        <a
          *ngFor="let item of links"
          [routerLink]="item.path"
          routerLinkActive="text-terracotta"
          [routerLinkActiveOptions]="{ exact: item.path === '/' }"
          class="text-sm font-bold transition hover:text-terracotta"
          [class.text-white]="!showSolidNav()"
          [class.text-ink]="showSolidNav()"
          >{{ item.label }}</a
        ><a
          routerLink="/contact"
          class="rounded-full bg-terracotta px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-terracotta/20"
          >Plan my trip</a
        >
      </div>
      <button
        class="rounded-full p-3 lg:hidden"
        [class.text-white]="!showSolidNav()"
        [class.text-ocean]="showSolidNav()"
        (click)="open.set(!open())"
        aria-label="Open navigation menu"
        [attr.aria-expanded]="open()"
      >
        ☰
      </button>
    </nav>
    @if (open()) {
      <div
        class="absolute inset-x-4 top-[72px] rounded-3xl bg-cream p-5 shadow-lift lg:hidden"
      >
        <div class="grid gap-1">
          @for (item of links; track item.path) {
            <a
              [routerLink]="item.path"
              (click)="open.set(false)"
              class="rounded-2xl px-4 py-3 font-bold text-ocean hover:bg-mist"
              >{{ item.label }}</a
            >
          }
          <a
            routerLink="/contact"
            (click)="open.set(false)"
            class="mt-2 rounded-2xl bg-terracotta px-4 py-3 text-center font-extrabold text-white"
            >Plan my trip</a
          >
        </div>
      </div>
    }
  </header>`,
  styles: [],
})
export class NavbarComponent {
  private readonly router = inject(Router);

  open = signal(false);
  scrolled = signal(false);
  isHomeRoute = signal(true);
  showSolidNav = computed(() => this.scrolled() || !this.isHomeRoute());

  links = [
    { label: "Destinations", path: "/destinations" },
    { label: "Journeys", path: "/tours" },
    { label: "Stories", path: "/blog" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  constructor() {
    this.updateNavState();
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.open.set(false);
        this.updateNavState();
      });
  }

  private updateNavState() {
    const activePath = this.router.url.split("?")[0].split("#")[0];
    this.isHomeRoute.set(activePath === "/");
    this.scrolled.set(window.scrollY > 30);
  }

  @HostListener("window:scroll") onScroll() {
    this.updateNavState();
  }
}
