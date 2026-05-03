import { effect, Injectable, signal } from '@angular/core';
import { tarefa } from '../model/tarefa.entity';

@Injectable({
  providedIn: 'root',
})

export class TarefasService {
  private readonly tarefas = signal<Array<tarefa>>([
    { id: "1", title: "levar o lixo para fora", completed: false },
    { id: "2", title: "Fazer trabalhos da faculdade", completed: true }
  ])


  // Inicializa o primeiro carregamento e já mantem os itens persistentes localmente
  constructor(){
    this._load()


    // Toda vez que a lista de tarefas for atualizada, chama o effect para atualizar no localstorage
    effect(() => {
      const items = this.tarefas();
      localStorage.setItem('tarefas', JSON.stringify(items))
    })
  }

  readonly items = this.tarefas.asReadonly()

  addItem(title: string) {
    const novaListaTarefas: tarefa = {
      id: crypto.randomUUID(),
      title,
      completed: false
    };

    this.tarefas.update((items) => [...items, novaListaTarefas])
  }

  toggle(id: string) {
    this.tarefas.update((items) =>
      items.map((item) =>
        item.id == id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  remove(id: string) {
    this.tarefas.update(items =>
      items.filter(item => item.id !== id)
    )
  }

  private _load() {
    const storedTarefas = localStorage.getItem('tarefas');

    if (storedTarefas) {
      this.tarefas.set(JSON.parse(storedTarefas))
    } else {
      this.tarefas.set([
        { id: "1", title: "levar o lixo para fora", completed: false },
        { id: "2", title: "Fazer trabalhos da faculdade", completed: true }
      ])
    }
  }

}
