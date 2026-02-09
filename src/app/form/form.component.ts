import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-form',
  imports: [FormField],
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
})
export class FormComponent {
  userModel = signal({ name: '' });
  userForm = form(this.userModel);
  setName(name: string) {
    this.userForm.name().value.set(name);
  }
}
