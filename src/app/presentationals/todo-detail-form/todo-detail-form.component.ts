import {Component, input, linkedSignal, output, ChangeDetectionStrategy} from '@angular/core';
import {disabled, form, FormField, FormRoot, required} from "@angular/forms/signals";
import {Todo} from "../../models/todo.models";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatButton} from "@angular/material/button";

@Component({
    selector: 'app-todo-detail-form',
    imports: [
        MatFormField,
        MatInput,
        MatLabel,
        FormField,
        FormRoot,
        MatButton
    ],
    templateUrl: './todo-detail-form.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './todo-detail-form.component.scss'
})
export class TodoDetailFormComponent {
  readonly todo = input.required<Todo>();

  readonly saved = output<Todo>();

  readonly todoModel = linkedSignal(() => ({...this.todo()}));
  readonly todoForm = form(this.todoModel, (path) => {
    disabled(path.id);
    required(path.value);
  });

  save(): void {
    if (this.todoForm().invalid()) {
      return;
    }

    this.saved.emit(this.todoModel());
  }
}
