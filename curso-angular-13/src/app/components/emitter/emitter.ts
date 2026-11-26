import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-emitter',
  styleUrl: './emitter.css',
  templateUrl: './emitter.html',
})
export class Emitter {

  @Output() mudarNumero = new EventEmitter<void>();

  @Output() mudarEstado = new EventEmitter<void>();

  funcaoMudarNumero(){
    this.mudarNumero.emit();
  }

  funcaoMudarEstado(){
    this.mudarEstado.emit();
  }

}
