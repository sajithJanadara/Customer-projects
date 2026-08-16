import { Component, input } from '@angular/core';
@Component({selector:'app-badge',standalone:true,template:`<span class="inline-flex items-center rounded-full bg-mist px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.14em] text-ocean">{{text()}}</span>`}) export class BadgeComponent{text=input('');}
