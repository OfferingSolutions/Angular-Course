import {Component, signal, ChangeDetectionStrategy} from '@angular/core';
import {form, FormField, FormRoot, required} from "@angular/forms/signals";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {PersonalInformation, passportValidator} from "./passport.validator";

@Component({
    selector: 'app-todo-detail-personal-information',
    imports: [
        FormField,
        FormRoot,
        MatFormField,
        MatInput,
        MatLabel,
        MatError
    ],
    templateUrl: './todo-detail-personal-information.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './todo-detail-personal-information.component.scss'
})
export class TodoDetailPersonalInformationComponent {
  readonly personalInformationModel = signal<PersonalInformation>({
    firstName: '',
    lastName: '',
    age: 0,
    passportId: ''
  });

  readonly form = form(this.personalInformationModel, (path) => {
    required(path.firstName);
    required(path.lastName);
    required(path.age);
    passportValidator(path);
  });
}
