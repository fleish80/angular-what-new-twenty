import { ChangeDetectionStrategy, Component, computed, input, model, output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  standalone: true,
  selector: 'app-signals',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Signals, @input(), @output(), @model(), @computed()</mat-card-title>
        <mat-card-subtitle>Signal-based component APIs</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="row">
          <button mat-raised-button color="primary" (click)="increment()">Increment</button>
          <span class="value">Counter: {{ counter() }}</span>
          <span class="value">Double (computed): {{ doubleCounter() }}</span>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Parent-provided input()</mat-label>
            <input matInput [value]="name()" readonly />
          </mat-form-field>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Two-way model()</mat-label>
            <input matInput [value]="username()" (input)="username.set($any($event.target).value)" />
          </mat-form-field>
          <button mat-stroked-button color="accent" (click)="submitUsername()">Emit output()</button>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
    .value { font-weight: 500; }
  `,
  ],
  imports: [MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalsComponent {
  protected counter = signal(0);
  protected doubleCounter = computed(() => this.counter() * 2);

  name = input('Angular');
  username = model('');
  usernameSubmitted = output<string>();

  increment(): void {
    this.counter.update((v) => v + 1);
  }

  submitUsername(): void {
    this.usernameSubmitted.emit(this.username());
  }

}


