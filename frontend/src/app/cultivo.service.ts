import {Injectable} from '@angular/core';
import {CultivoInfo} from './cultivo';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CultivoService {
  private readonly apiUrl = '/api/cultivos';

  constructor(private readonly http: HttpClient) {}

  getAllCultivos(): Observable<CultivoInfo[]> {
    return this.http.get<CultivoInfo[]>(this.apiUrl);
  }

  getCultivoById(id: number): Observable<CultivoInfo> {
    return this.http.get<CultivoInfo>(`${this.apiUrl}/${id}`);
  }
}
