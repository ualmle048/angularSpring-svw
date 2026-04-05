import {Component, input} from '@angular/core';
import {CultivoInfo} from '../cultivo';
import {RouterLink} from '@angular/router';
@Component({
  selector: 'app-cultivo-data',
  imports: [RouterLink],
  template: `
    <section class="listing">
      <h2 class="listing-heading">{{ cultivo().nombre }}</h2>
      <p class="listing-location">Estación: {{ cultivo().estacion }}</p>
      <p class="listing-price">Precio: {{ cultivo().precio_venta }}</p>
      <a [routerLink]="['/details', cultivo().id]">Ver más</a>
    </section>
  `,
  styleUrls: ['./cultivo-data.css'],
})
export class CultivoData {
  cultivo = input.required<CultivoInfo>();
}