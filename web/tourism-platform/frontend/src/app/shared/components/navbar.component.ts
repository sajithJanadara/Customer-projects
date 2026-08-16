import { Component, HostListener, computed, inject, signal } from "@angular/core";
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";
import { filter } from "rxjs/operators";
@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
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
