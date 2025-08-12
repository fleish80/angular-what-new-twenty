import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-view-transitions',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>View Transitions</mat-card-title>
        <mat-card-subtitle>Animated route transitions with the router</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>Each navigation uses the browser View Transitions API for smooth transitions.</p>
        <button mat-raised-button color="primary" (click)="toggle()">Toggle state</button>

        @switch (state()) {
          @case ('A') { <p>State A</p> }
          @case ('B') { <p>State B</p> }
        }
      </mat-card-content>
    </mat-card>
  `,
  imports: [MatCardModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewTransitionsComponent {
  protected state = signal<'A' | 'B'>('A');
  toggle(): void {
    this.state.update((s) => (s === 'A' ? 'B' : 'A'));
  }
}


