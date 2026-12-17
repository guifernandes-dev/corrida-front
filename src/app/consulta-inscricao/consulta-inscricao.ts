import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Inscricao, Api } from './api';
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-consulta-inscricao',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './consulta-inscricao.html',
  styleUrl: './consulta-inscricao.css',
})
export class ConsultaInscricao {
  protocolo = '';
  resultado = signal<Inscricao | null>(null);
  mensagem = signal('');
  api = inject(Api)

  consultar(): void {
    const codigo = this.protocolo.trim().toUpperCase();
    this.resultado.set(null);
    this.mensagem.set('');

    if (!codigo) {
      this.mensagem.set('Digite o protocolo para consultar.');
      return;
    }

    this.api.getInscricao(codigo).subscribe({
      next: (inscricao) => {
        console.log(inscricao);

        this.resultado.set(inscricao);
      },
      error: (erro: HttpErrorResponse) => {
        const mensagem = erro.error?.error;
        console.log(erro);
        
        this.mensagem.set(
          typeof mensagem === 'string' && mensagem
            ? mensagem
            : 'Erro ao consultar a inscrição.'
        );
      }
    });
  }
}
