import {SchemaPathTree, validate} from "@angular/forms/signals";

export interface PersonalInformation {
  firstName: string;
  lastName: string;
  age: number;
  passportId: string;
}

export function passportValidator(path: SchemaPathTree<PersonalInformation>): void {
  validate(path.passportId, (ctx) => {
    const isAdult = ctx.valueOf(path.age) >= 18;
    const hasPassportValue = Boolean(ctx.value());
    const hasError = isAdult && !hasPassportValue;

    return hasError ? {kind: 'passportIdRequired'} : undefined;
  });
}
