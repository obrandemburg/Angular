import { Component } from '@angular/core';
import type { Animal } from '../../Animal';

@Component({
  imports: [],
  selector: 'app-list-render',
  styleUrl: './list-render.css',
  templateUrl: './list-render.html',
})
export class ListRender {
  animals: Animal[] = [
    { name: 'Kiara', type: 'Cachorro', cor: "Preto e branco" },
    { name: 'Nina', type: 'Cachorro', cor: "Marrom" },
    { name: 'Princesa', type: 'Gato', cor: "Branco e preto" },
    { name: 'Tacinha', type: 'Gato', cor: "Laranja" },
    { name: 'Pipoca', type: 'Gato', cor: "Marrom" },
  ];

  CorVisivel : boolean = false;

  toogleCor(){
    this.CorVisivel = !this.CorVisivel;
  }

}
