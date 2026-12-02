import { Service } from '@angular/core';
import { Animal } from '../Animal';

@Service()
export class List {

    removerAnimal(animals : Animal[], animal : Animal){
        return animals.filter((a) => a.name != animal.name);
    }

}
