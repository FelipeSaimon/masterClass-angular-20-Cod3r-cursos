import { Component, signal } from '@angular/core';
import { Title } from '../../components/shared/title/title';

@Component({
  selector: 'app-contador',
  imports: [Title],
  templateUrl: './contador.html',
  styleUrl: './contador.css',
})
export class Contador {
  contador = signal(0)

  increment() {
    this.contador.update((c) => c + 1)
  }

  decrement() {
    this.contador.update(c => c-1)
  }

  reset(){
    this.contador.set(0)
  }
}
