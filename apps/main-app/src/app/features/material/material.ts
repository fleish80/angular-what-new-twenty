import { ChangeDetectionStrategy, Component, computed, inject, input, model, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

interface Option {
  value: string;
  label: string;
}

@Component({
  standalone: true,
  selector: 'app-material-showcase',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>{{ title() }}</mat-card-title>
        <mat-card-subtitle>Angular 20 features in Material</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="row">
          <button mat-raised-button color="primary" (click)="openSnack()">Show snackbar</button>
          <button mat-stroked-button color="accent" (click)="showAdvanced.set(!showAdvanced())">
            Toggle advanced (&#64;if)
          </button>
          <button mat-flat-button color="warn" (click)="selected.set(null)">Clear selection</button>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Your name (model())</mat-label>
            <input
              matInput
              [value]="name()"
              (input)="onNameInput($event)"
              placeholder="Type here..."
            />
          </mat-form-field>

          @defer (on idle) {
            <mat-form-field appearance="outline">
              <mat-label>Select option (&#64;for)</mat-label>
              <mat-select
                [value]="selected()"
                (selectionChange)="onSelectChange($event.value)"
              >
                <mat-option [value]="null">None</mat-option>
                @for (opt of options(); track opt.value) {
                  <mat-option [value]="opt.value">{{ opt.label }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
          } @placeholder {
            <span>Preparing options…</span>
          }

          <mat-slide-toggle [checked]="showAdvanced()" (change)="onToggleChange($event.checked)">Show advanced</mat-slide-toggle>
        </div>

        @if (showAdvanced()) {
          <div class="row">
            <span class="value">Selected: {{ selectedLabel() }}</span>
          </div>
        } @else {
          <div class="row">
            <span class="value">Advanced info hidden</span>
          </div>
        }
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
    mat-card { display: block; }
  `,
  ],
  imports: [
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatSelectModule,
    MatSnackBarModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaterialShowcaseComponent {
  private readonly snackBar = inject(MatSnackBar);

  title = input('Angular Material v20');
  name = model('');
  showAdvanced = model(false);
  selected = model<string | null>(null);

  options = signal<Option[]>([
    { value: 'one', label: 'One' },
    { value: 'two', label: 'Two' },
    { value: 'three', label: 'Three' },
  ]);

  selectedLabel = computed(() => {
    const value = this.selected();
    if (value === null) return 'None';
    const match = this.options().find((o) => o.value === value);
    return match?.label ?? 'None';
  });

  protected trackOption = (index: number, opt: Option): string => opt.value;

  onNameInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.name.set(target?.value ?? '');
  }

  onSelectChange(value: string | null): void {
    this.selected.set(value);
  }

  onToggleChange(checked: boolean): void {
    this.showAdvanced.set(checked);
  }

  openSnack(): void {
    this.snackBar.open(`Selected: ${this.selectedLabel()}`, 'Close', { duration: 1500 });
  }
}


