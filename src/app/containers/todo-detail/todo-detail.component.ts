import { Component, computed, inject, input, resource, ChangeDetectionStrategy } from '@angular/core';
import { lastValueFrom } from "rxjs";
import { TodoService } from "../../services/todo.service";
import { TodoDetailFormComponent } from "../../presentationals/todo-detail-form/todo-detail-form.component";
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import { Todo } from "../../models/todo.models";
import {
    TodoDetailPersonalInformationComponent
} from "../../presentationals/todo-detail-personal-information/todo-detail-personal-information.component";

@Component({
    selector: 'app-todo-detail',
    imports: [TodoDetailFormComponent, MatProgressSpinner, TodoDetailPersonalInformationComponent],
    templateUrl: './todo-detail.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './todo-detail.component.scss'
})
export class TodoDetailComponent {
    readonly id = input.required<string>();
    readonly #todoService = inject(TodoService);
    readonly #todoResource = resource({
        params: this.id,
        loader: ({params}) =>
            lastValueFrom(this.#todoService.get(params))
    });

    todo = computed(() => this.#todoResource.value() ?? null);

    save(todo: Todo): void {
        this.#todoService.update(todo)
    }
}
