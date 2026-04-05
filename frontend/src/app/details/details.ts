import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CultivoService} from '../cultivo.service';
import {CultivoInfo} from '../cultivo';

@Component({
  selector: 'app-details',
  imports: [],
  template: `
    @if (loading) {
      <p>Cargando detalles del cultivo...</p>
    } @else if (errorMessage) {
      <p>{{ errorMessage }}</p>
    } @else {
    <article>
      <section class="listing-description">
        <h2 class="listing-heading">{{ cultivo?.nombre }}</h2>
        <p class="listing-location">Estación: {{ cultivo?.estacion }}</p>
      </section>
      <section class="listing-features">
        <h2 class="section-heading">Detalles del cultivo</h2>
        <ul>
          <li>Semilla: {{ cultivo?.semilla }}</li>
          <li>Tiempo de crecimiento: {{ cultivo?.tiempo_crecimiento }}</li>
          <li>Precio de venta: {{ cultivo?.precio_venta }}</li>
        </ul>
      </section>
    </article>
    }
  `,
  styleUrls: ['./details.css'],
})
export class Details implements OnInit {
  route: ActivatedRoute = inject(ActivatedRoute);
  cultivoService = inject(CultivoService);
  cdr = inject(ChangeDetectorRef);
  cultivo: CultivoInfo | undefined;
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    const rawId = this.route.snapshot.paramMap.get('id');
    const id = Number(rawId);

    if (!rawId || !Number.isFinite(id) || id <= 0) {
      this.errorMessage = 'El identificador del cultivo no es válido.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    this.cultivoService.getCultivoById(id).subscribe({
      next: (cultivo) => {
        this.cultivo = cultivo;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'No se pudieron cargar los detalles del cultivo.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}