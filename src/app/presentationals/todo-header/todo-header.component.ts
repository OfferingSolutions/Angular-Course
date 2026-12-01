import {Component, input, ChangeDetectionStrategy} from '@angular/core';

@Component({
    selector: 'app-todo-header',
    imports: [],
    templateUrl: './todo-header.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './todo-header.component.scss'
})
export class TodoHeaderComponent {
  readonly todoLength = input.required<number>();
}
