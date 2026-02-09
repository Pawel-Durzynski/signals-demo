import { Routes } from '@angular/router';
import { IntroductionComponent } from './introduction/introduction.component';
import { CounterComponent } from './counter/counter.component';
import { FormComponent } from './form/form.component';

export const routes: Routes = [
  { path: '', component: IntroductionComponent },
  { path: 'counter', component: CounterComponent },
  { path: 'form', component: FormComponent },
];
