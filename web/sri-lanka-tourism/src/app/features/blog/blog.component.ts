import { Component, computed, signal } from "@angular/core";
import { BlogCardComponent } from "../../shared/components/blog-card.component";
import { SectionHeadingComponent } from "../../shared/components/section-heading.component";
import { BLOG_POSTS } from "../../data/blog";
@Component({
  selector: "app-blog",
  standalone: true,
  imports: [BlogCardComponent, SectionHeadingComponent],
  template: `<main class="pt-28"><section class="bg-sand section-pad"><div class="container-page"><app-section-heading eyebrow="Stories from the island" title="Travel notes for curious people." subtitle="Practical planning, local context and the small details that make a trip feel personal."/><div class="mt-10 flex flex-wrap gap-2">@for(c of categories; track c){<button (click)="category.set(c)" [class.bg-ocean]="category()===c" [class.text-white]="category()===c" class="rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-ocean">{{c}}</button>}</div></div></section><section class="section-pad"><div class="container-page grid gap-10 md:grid-cols-2 lg:grid-cols-3">@for(post of filtered(); track post.slug){<app-blog-card [post]="post"/>}</div></section></main>`,
})
export class BlogComponent {
  category = signal("All");
  categories = ["All", "Planning", "Experiences", "Wildlife"];
  filtered = computed(() =>
    this.category() === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === this.category()),
  );
}
