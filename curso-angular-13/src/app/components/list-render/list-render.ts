import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list-render',
  styleUrl: './list-render.css',
  templateUrl: './list-render.html',
})
export class ListRender {
  animals = [
    {name: "Kiara", type: "Cachorro"},
    {name: "Nina", type: "Cachorro"},
    {name: "Princesa", type: "Gato"},
    {name: "Tacinha", type: "Gato"},
    {name: "Pipoca", type: "Gato"}
  ];


}
