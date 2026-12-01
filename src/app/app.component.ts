import {Component, ChangeDetectionStrategy} from '@angular/core';
import {TodoComponent} from "./containers/todo/todo.component";

@Component({
    selector: 'app-root',
    imports: [
        TodoComponent
    ],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent {}
