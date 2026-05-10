import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

/** Página Coming Soon con countdown */
@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="coming-soon-page">
      <div class="container text-center py-5">
        <i class="bi bi-rocket-takeoff display-1" style="color:var(--primary)"></i>
        <h1 class="mt-4">Próximamente</h1>
        <p class="text-muted mb-4" style="max-width:500px;margin:0 auto">Estamos trabajando en algo increíble. ¡Mantente atento!</p>
        <div class="countdown d-flex justify-content-center gap-3 flex-wrap">
          <div class="countdown-box" *ngFor="let u of units">
            <span class="countdown-value">{{ u.value }}</span>
            <span class="countdown-label">{{ u.label }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .coming-soon-page { min-height: 60vh; display: flex; align-items: center; }
    .countdown-box {
      background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius-sm);
      padding: 1.25rem 1.5rem; min-width: 100px; text-align: center;
    }
    .countdown-value { display: block; font-size: 2.5rem; font-weight: 700; color: var(--primary); font-family: var(--font-ui); }
    .countdown-label { font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
  `]
})
export class ComingSoonComponent implements OnInit, OnDestroy {
  units = [
    { label: 'Días', value: 0 },
    { label: 'Horas', value: 0 },
    { label: 'Minutos', value: 0 },
    { label: 'Segundos', value: 0 }
  ];
  private timer: any;
  private target = new Date('2026-09-01T00:00:00');

  ngOnInit(): void {
    this.update();
    this.timer = setInterval(() => this.update(), 1000);
  }
  ngOnDestroy(): void { clearInterval(this.timer); }

  private update(): void {
    const diff = Math.max(0, this.target.getTime() - Date.now());
    this.units[0].value = Math.floor(diff / 86400000);
    this.units[1].value = Math.floor((diff % 86400000) / 3600000);
    this.units[2].value = Math.floor((diff % 3600000) / 60000);
    this.units[3].value = Math.floor((diff % 60000) / 1000);
  }
}
