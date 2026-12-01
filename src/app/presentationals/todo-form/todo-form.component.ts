import {Component, output, signal, ChangeDetectionStrategy} from '@angular/core';
import {MatFormField, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatIconButton} from "@angular/material/button";
import {MatInput} from "@angular/material/input";
import {form, FormField, required} from "@angular/forms/signals";

@Component({
    selector: 'app-todo-form',
    imports: [
        MatFormField,
        MatIcon,
        MatIconButton,
        MatInput,
        MatLabel,
        MatSuffix,
        FormField
    ],
    templateUrl: './todo-form.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './todo-form.component.scss'
})
export class TodoFormComponent {

  readonly addTodoClicked = output<string>();

  readonly todoModel = signal({value: ''});
  readonly todoForm = form(this.todoModel, (path) => {
    required(path.value);
  });

  addTodo(): void {
    if (this.todoForm().invalid()) {
      return;
    }

    this.addTodoClicked.emit(this.todoModel().value);
    this.todoForm().reset({value: ''});
  }
}
