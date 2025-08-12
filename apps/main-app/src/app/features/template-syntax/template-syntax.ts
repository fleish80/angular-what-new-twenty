import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  standalone: true,
  selector: 'app-template-syntax',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Template Syntax Enhancements</mat-card-title>
        <mat-card-subtitle>Exponentiation, 'in' operator, template literals</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Number</mat-label>
            <input matInput type="number" [value]="num()" (input)="num.set($any($event.target).valueAsNumber)" />
          </mat-form-field>
          <p>Square (**) = {{ num() ** 2 }}</p>
        </div>

        <div class="row">
          <p>
            'name' in user = {{ hasName() }}
          </p>
        </div>

        <div class="row">
          <p [class]="dynamicClass()">Dynamic class via template literal</p>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
  `,
  ],
  imports: [MatCardModule, MatFormFieldModule, MatInputModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemplateSyntaxComponent {
  protected num = signal(2);
  protected user: Record<string, unknown> = { name: 'Ada', role: 'Admin' };
  protected hasName = computed(() => 'name' in this.user);
  protected dynamicClass = computed(() => `demo-class-${this.num()}`);
}


