import { Component, inject } from '@angular/core';
import { Title } from '../../components/shared/title/title';
import { TarefasService } from '../../services/tarefas.service';
import {MatIconModule} from '@angular/material/icon'

@Component({
  selector: 'app-tarefas',
  imports: [Title, MatIconModule],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css',
})
export class Tarefas {
  readonly items = inject(TarefasService)

  addItem(event: Event, input: HTMLInputElement){
    event.preventDefault()

    const title = input.value.trim()

    if(!title) {return;}

    // Chama a service de tarefas
    this.items.addItem(title);
    input.value = ''
  }
}
