import { Component } from '@angular/core';
import { FrutaService } from '../service/fruta-service';

@Component({
  selector: 'app-lista-frutas',
  imports: [],
  templateUrl: './lista-frutas.html',
  styleUrl: './lista-frutas.css',
})
export class ListaFrutas {

constructor(private frutaService: FrutaService){}

get frutas(){
  return this.frutaService.listar();
}

remover(id: number){
  this.frutaService.marcarConsumida(id);
}

}
