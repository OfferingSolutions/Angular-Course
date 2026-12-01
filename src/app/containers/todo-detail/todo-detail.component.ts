import { Component, computed, inject, input, resource, ChangeDetectionStrategy } from '@angular/core';
import { lastValueFrom } from "rxjs";
import { TodoService } from "../../services/todo.service";
import { TodoDetailFormComponent } from "../../presentationals/todo-detail-form/todo-detail-form.component";
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import { Todo } from "../../models/todo.models";

@Component({
    selector: 'app-todo-detail',
    imports: [TodoDetailFormComponent, MatProgressSpinner],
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
