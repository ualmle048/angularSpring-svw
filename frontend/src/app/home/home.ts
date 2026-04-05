import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {CultivoData} from '../cultivo-data/cultivo-data';
import {CultivoInfo} from '../cultivo';
import {CultivoService} from '../cultivo.service';
@Component({
  selector: 'app-home',
  imports: [CultivoData],
  template: `
    <section>
      <form>
        <input type="text" placeholder="Filtrar por nombre o estación" #filter />
        <button class="primary" type="button" (click)="filterResults(filter.value)">Buscar</button>
      </form>
    </section>
    <section class="results">
      @for (cultivo of visibleCultivoList; track $index) {
        <app-cultivo-data [cultivo]="cultivo" />
      }
    </section>
  `,
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  cultivoService: CultivoService = inject(CultivoService);
  cdr = inject(ChangeDetectorRef);
  cultivoList: CultivoInfo[] = [];
  filteredLocationList: CultivoInfo[] = [];
  activeFilterText = '';

  get visibleCultivoList(): CultivoInfo[] {
    return this.activeFilterText ? this.filteredLocationList : this.cultivoList;
  }

  ngOnInit(): void {
    this.cultivoService.getAllCultivos().subscribe((cultivos) => {
      this.cultivoList = cultivos;
      this.filteredLocationList = [];
      this.cdr.detectChanges();
    });
  }

  filterResults(text: string) {
    this.activeFilterText = text.trim().toLowerCase();

    if (!this.activeFilterText) {
      this.filteredLocationList = [];
      return;
    }

    this.filteredLocationList = this.cultivoList.filter(
      (cultivo) =>
        cultivo.nombre.toLowerCase().includes(this.activeFilterText) ||
        cultivo.estacion.toLowerCase().includes(this.activeFilterText),
    );
  }
}