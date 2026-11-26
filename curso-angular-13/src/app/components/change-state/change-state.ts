import { Component } from '@angular/core';
import { Emitter } from '../emitter/emitter'

@Component({
  imports: [Emitter],
  selector: 'app-change-state',
  styleUrl: './change-state.css',
  templateUrl: './change-state.html',
})
export class ChangeState {
  numero : number = 0;
  estado : boolean = false;

  trocarNumero(){
    this.numero = Math.floor(Math.random() * 10);
  }

  trocarEstado(){
    this.estado = !this.estado;
  }


}
