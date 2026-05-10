import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

/** Página Sobre Nosotros */
@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbComponent],
  template: `
    <div class="container section-spacing">
      <app-breadcrumb></app-breadcrumb>
      <h1 class="section-title section-title--center">Sobre Nosotros</h1>
      <!-- Historia -->
      <div class="row g-5 align-items-center mt-2">
        <div class="col-lg-6">
          <img src="/assets/images/logo.jpg" alt="Nuestra historia" class="img-fluid rounded" style="border-radius:var(--radius)!important" />
        </div>
        <div class="col-lg-6">
          <h3>Nuestra Historia</h3>
          <p class="text-muted">ShoeVault nació en 2020 con una misión clara: ofrecer calzado de calidad a precios justos. Lo que comenzó como un pequeño taller artesanal se ha convertido en una referencia del calzado online.</p>
          <p class="text-muted">Creemos que cada paso importa. Por eso seleccionamos cuidadosamente cada par de zapatos, priorizando la comodidad, el diseño y la sostenibilidad.</p>
        </div>
      </div>
      <!-- Misión / Visión / Valores -->
      <div class="row g-4 mt-5">
        <div class="col-md-4" *ngFor="let item of values">
          <div class="card-shoe p-4 text-center h-100">
            <i class="bi {{item.icon}} display-4" style="color:var(--primary)"></i>
            <h5 class="mt-3">{{ item.title }}</h5>
            <p class="text-muted">{{ item.desc }}</p>
          </div>
        </div>
      </div>
      <!-- Equipo -->
      <h3 class="section-title section-title--center mt-5">Nuestro Equipo</h3>
      <div class="row g-4 mt-2 justify-content-center">
        <div class="col-lg-3 col-md-4 col-6" *ngFor="let member of team">
          <div class="card-shoe text-center p-3">
            <img [src]="member.image" [alt]="member.name" class="rounded-circle mb-3" style="width:100px;height:100px;object-fit:cover;margin:0 auto;display:block" />
            <h6>{{ member.name }}</h6>
            <small class="text-muted">{{ member.role }}</small>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AboutUsComponent {
  values = [
    { icon: 'bi-bullseye', title: 'Misión', desc: 'Democratizar el acceso a calzado de calidad, combinando artesanía y tecnología.' },
    { icon: 'bi-eye', title: 'Visión', desc: 'Ser la tienda de calzado online de referencia en Europa para 2028.' },
    { icon: 'bi-heart', title: 'Valores', desc: 'Calidad, sostenibilidad, innovación y un servicio al cliente excepcional.' }
  ];
  team = [
    { name: 'María García', role: 'CEO & Fundadora', image: '/assets/images/support1.webp' },
    { name: 'Carlos López', role: 'Director de Diseño', image: '/assets/images/support2.webp' },
    { name: 'Ana Martínez', role: 'Responsable de Logística', image: '/assets/images/support3.webp' },
    { name: 'Pablo Ruiz', role: 'Marketing Digital', image: '/assets/images/support4.png' }
  ];
}
