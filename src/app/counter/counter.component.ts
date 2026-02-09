import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.scss'],
})
export class CounterComponent {
  count = signal(0);

  doubled = computed(() => this.count() * 2);

  isEven = computed(() => this.count() % 2 === 0);

  constructor() {
    effect(() => {
      console.log('Count changed:', this.count());
    });
  }

  increment() {
    this.count.update((v) => v + 1);
  }
}
