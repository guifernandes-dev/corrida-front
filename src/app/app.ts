import { Component } from '@angular/core';
import { ConsultaInscricao } from './consulta-inscricao/consulta-inscricao';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ConsultaInscricao],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
