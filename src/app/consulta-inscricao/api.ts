import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type Situacao = 'Pendente' | 'Confirmada' | 'Cancelada';

export interface Inscricao {
  protocolo: string;
  modalidade: string;
  situacao: Situacao;
}

@Injectable({
  providedIn: 'root',
})
export class Api {
  http = inject(HttpClient);
  
  getInscricao(protocolo: string): Observable<Inscricao> {
    return this.http.get<Inscricao>(`/api/inscricao/${encodeURIComponent(protocolo)}`);
  }
}
