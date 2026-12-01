import {Component, computed, signal, ChangeDetectionStrategy} from '@angular/core';
import {Todo} from "../models/todo.models";
import {form, FormField, required} from "@angular/forms/signals";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatIconModule} from "@angular/material/icon";
import {MatButtonModule} from "@angular/material/button";

@Component({
    selector: 'app-todo',
    imports: [
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        FormField
    ],
    templateUrl: './todo.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './todo.component.scss'
})
export class TodoComponent {
  readonly todoModel = signal({value: ''});
  readonly todoForm = form(this.todoModel, (path) => {
    required(path.value);
  });

  readonly todos = signal<Todo[]>([]);

  readonly todoLength = computed(() => this.todos().length);

  addTodo(): void {
    if (this.todoForm().invalid()) {
      return;
    }

    const todo: Todo = {
      id: '1',
      value: this.todoModel().value,
      done: false
    };

    this.todos.update((todos) => [...todos, todo]);
  }
}
