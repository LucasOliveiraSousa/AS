import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FrutaService {

  private frutas: any[] = [];
  private idCounter = 1;

  constructor() { }

  listar(): any[] {
    return this.frutas;
  }

  adicionar(nome: string): void {
    this.frutas.push({
      id: this.idCounter++,
      nome: nome,
      consumida: false
    });
  }

  remover(id: number): void {
    this.frutas = this.frutas.filter(f => f.id !== id);
  }

  marcarConsumida(id: number): void {
    const fruta = this.frutas.find(f => f.id === id);
    if (fruta) fruta.consumida = true;
  }
}
