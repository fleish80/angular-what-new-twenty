import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';

@Component({
  standalone: true,
  selector: 'app-material-showcase',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Angular Material v20</mat-card-title>
        <mat-card-subtitle>Basic components</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="row">
          <button mat-raised-button color="primary">Primary</button>
          <button mat-stroked-button color="accent">Accent</button>
          <button mat-flat-button color="warn">Warn</button>
        </div>
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Your name</mat-label>
            <input matInput placeholder="Type here..." />
          </mat-form-field>
          <mat-select placeholder="Select option">
            <mat-option value="one">One</mat-option>
            <mat-option value="two">Two</mat-option>
          </mat-select>
          <mat-slide-toggle>Toggle me</mat-slide-toggle>
        </div>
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
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaterialShowcaseComponent {}


