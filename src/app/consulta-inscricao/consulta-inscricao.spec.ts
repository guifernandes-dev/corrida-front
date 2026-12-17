import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ConsultaInscricao } from './consulta-inscricao';

describe('ConsultaInscricao', () => {
  let componente: ConsultaInscricao;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    componente = TestBed.runInInjectionContext(() => new ConsultaInscricao());
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('normaliza o protocolo e exibe a inscrição retornada pela API', () => {
    componente.protocolo = '  corrida-001  ';
    componente.consultar();

    const request = http.expectOne('/api/inscricao/CORRIDA-001');
    expect(request.request.method).toBe('GET');
    request.flush({ protocolo: 'CORRIDA-001', modalidade: '10 km', situacao: 'Confirmada' });

    expect(componente.resultado()?.situacao).toBe('Confirmada');
    expect(componente.resultado()?.protocolo).toBe('CORRIDA-001');
  });

  it('exibe a mensagem de erro retornada pela API', () => {
    componente.protocolo = 'CORRIDA-999';
    componente.consultar();

    http.expectOne('/api/inscricao/CORRIDA-999').flush(
      { error: 'Inscrição não encontrada.' },
      { status: 404, statusText: 'Not Found' },
    );

    expect(componente.resultado()).toBeNull();
    expect(componente.mensagem()).toBe('Inscrição não encontrada.');
  });

  it('informa falhas sem mensagem retornada pela API', () => {
    componente.protocolo = 'CORRIDA-001';
    componente.consultar();

    http.expectOne('/api/inscricao/CORRIDA-001').flush(null, {
      status: 500,
      statusText: 'Internal Server Error',
    });

    expect(componente.mensagem()).toBe('Erro ao consultar a inscrição.');
  });
});
