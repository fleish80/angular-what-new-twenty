import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';

type Item = { id: number; name: string };

@Component({
  standalone: true,
  selector: 'app-control-flow',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>New Control Flow: &#64;if, &#64;for, &#64;switch</mat-card-title>
        <mat-card-subtitle>With track functions</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="row">
          <button mat-raised-button color="primary" (click)="toggle()">Toggle</button>
          <button mat-stroked-button color="accent" (click)="shuffle()">Shuffle</button>
          <button mat-stroked-button color="warn" (click)="add()">Add</button>
        </div>

        @if (showList()) {
          <mat-nav-list>
            @for (item of items(); track item.id) {
              <a mat-list-item>
                <span matListItemTitle>{{ item.name }}</span>
                <span matListItemLine>ID: {{ item.id }}</span>
              </a>
            }
          </mat-nav-list>
        } @else {
          <p>No items to display.</p>
        }
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
  `,
  ],
  imports: [MatCardModule, MatButtonModule, MatListModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlFlowComponent {
  protected showList = signal(true);
  protected items = signal<Item[]>([
    { id: 1, name: 'Alpha' },
    { id: 2, name: 'Bravo' },
    { id: 3, name: 'Charlie' },
  ]);

  toggle(): void {
    this.showList.update((v) => !v);
  }

  shuffle(): void {
    this.items.update((arr) => [...arr].sort(() => Math.random() - 0.5));
  }

  add(): void {
    this.items.update((arr) => [
      ...arr,
      { id: Math.max(0, ...arr.map((i) => i.id)) + 1, name: `Item ${arr.length + 1}` },
    ]);
  }
}


