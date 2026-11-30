import { Component, signal } from '@angular/core';
import { FirstComponent } from './components/first-component/first-component';
import { ParentDataComponent } from './components/parent-data-component/parent-data-component';
import { Directives } from './components/directives/directives';
import { IfRender } from './components/if-render/if-render';
import { Eventos } from './components/eventos/eventos';
import { ChangeState } from "./components/change-state/change-state"
import { ListRender } from "./components/list-render/list-render"
import { Pipes } from './components/pipes/pipes';
import { TwoWayBinding } from './components/two-way-binding/two-way-binding';

@Component({
  imports: [FirstComponent, ParentDataComponent, Directives, IfRender, Eventos, ChangeState, ListRender, Pipes, TwoWayBinding],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  userName = 'Matheus';
  birthDate = '12/2/2005';

  protected readonly title = signal('curso-angular-13');
}
