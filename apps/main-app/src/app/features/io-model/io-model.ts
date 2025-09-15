import { ChangeDetectionStrategy, Component, input, model, output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-child-io-demo',
  template: `
    <div class="row">
      <mat-form-field appearance="outline">
        <mat-label>{{ title() }}</mat-label>
        <input
          matInput
          [value]="name()"
          (input)="name.set($any($event.target).value)"
          placeholder="Enter your name"
        />
      </mat-form-field>
      <button mat-raised-button color="primary" (click)="emitGreeting()">Greet</button>
    </div>
  `,
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; }
  `,
  ],
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChildIoDemoComponent {
  title = input<string>('Child @input() title');
  name = model<string>('');
  greet = output<string>();

  emitGreeting(): void {
    this.greet.emit(`Hello, ${this.name()}!`);
  }
}

@Component({
  standalone: true,
  selector: 'app-io-model-demo',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Inputs (@input), Models (@model), Outputs (@output)</mat-card-title>
        <mat-card-subtitle>Parent ↔ Child data flow</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Parent provides child's title (@input)</mat-label>
            <input matInput [value]="childTitle()" (input)="childTitle.set($any($event.target).value)" />
          </mat-form-field>
          <button mat-stroked-button color="primary" (click)="resetTitle()">Reset title</button>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Parent keeps child's name in a signal</mat-label>
            <input matInput [value]="childName()" (input)="childName.set($any($event.target).value)" />
          </mat-form-field>
        </div>

        <app-child-io-demo
          [title]="childTitle()"
          [name]="childName()"
          (nameChange)="childName.set($event)"
          (greet)="onGreet($event)"
        ></app-child-io-demo>

        <div class="info">
          <div>Parent sees child name (@model): <strong>{{ childName() }}</strong></div>
          <div>@output() received: <strong>{{ lastGreeting() || '—' }}</strong></div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
    .info { margin-top: 16px; display: grid; gap: 8px; }
  `,
  ],
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, ChildIoDemoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IoModelDemoComponent {
  protected childTitle = signal<string>('Child @input() title');
  protected childName = signal<string>('Angular');
  protected lastGreeting = signal<string | null>(null);

  resetTitle(): void {
    this.childTitle.set('Child @input() title');
  }

  onGreet(message: string): void {
    this.lastGreeting.set(message);
  }
}





