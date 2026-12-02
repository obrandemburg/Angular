import { Component } from '@angular/core';
import type { Animal } from '../../Animal';
import { List } from '../../service/list';

@Component({
  imports: [],
  selector: 'app-list-render',
  styleUrl: './list-render.css',
  templateUrl: './list-render.html',
})

export class ListRender {

  constructor(private _listService : List){

  }

  animals: Animal[] = [
    { name: 'Kiara', type: 'Cachorro', cor: "Preto e branco" },
    { name: 'Nina', type: 'Cachorro', cor: "Marrom" },
    { name: 'Princesa', type: 'Gato', cor: "Branco e preto" },
    { name: 'Tacinha', type: 'Gato', cor: "Laranja" },
    { name: 'Pipoca', type: 'Gato', cor: "Marrom" },
    {name: 'Luke', type: 'Cachorro', cor: "Branco"},
    {name: 'Niko', type: 'Cachorro', cor: "Preto"}
  ];

  CorVisivel : boolean = false;

  toogleCor(){
    this.CorVisivel = !this.CorVisivel;
  }

  removerAnimal(animal : Animal){
    this.animals = this._listService.removerAnimal(this.animals, animal);
  }

}
