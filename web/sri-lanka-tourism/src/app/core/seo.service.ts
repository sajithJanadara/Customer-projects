import { Injectable, inject } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
@Injectable({ providedIn: "root" })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  update(title: string, description: string) {
    this.title.setTitle(`${title} | Serendipity Sri Lanka`);
    this.meta.updateTag({ name: "description", content: description });
    this.meta.updateTag({ property: "og:title", content: title });
    this.meta.updateTag({ property: "og:description", content: description });
  }
}
