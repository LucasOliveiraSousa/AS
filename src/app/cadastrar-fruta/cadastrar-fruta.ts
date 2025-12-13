import { Component } from '@angular/core';
import { FrutaService } from '../service/fruta-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastrar-fruta',
  imports: [FormsModule],
  templateUrl: './cadastrar-fruta.html',
  styleUrl: './cadastrar-fruta.css',
})
export class CadastrarFruta {

nomeFruta: string = '';

constructor(private frutaService: FrutaService){}

cadastrar(){
  if (this.nomeFruta.trim() !== ''){
    this.frutaService.adicionar(this.nomeFruta);
    this.nomeFruta = '';
    alert('nova fruta cadastrada');
  }
}

}
