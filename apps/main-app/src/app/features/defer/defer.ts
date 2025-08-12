import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-heavy',
  template: `
    <p>Heavy component initialized at: {{ now() | date:'mediumTime' }}</p>
  `,
  imports: [DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeavyComponent {
  protected now = signal(new Date());
}

@Component({
  standalone: true,
  selector: 'app-defer',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Deferrable Views (&#64;defer)</mat-card-title>
        <mat-card-subtitle>Defer loading heavy content</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>Below content is deferred until interaction:</p>

        @defer (on interaction; prefetch on idle) {
          <app-heavy></app-heavy>
        } @placeholder {
          <p>Placeholder: lightweight preview...</p>
        } @loading {
          <p>Loading...</p>
        } @error {
          <p>Failed to load content.</p>
        }
      </mat-card-content>
    </mat-card>
  `,
  imports: [MatCardModule, MatButtonModule, HeavyComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeferComponent {}


