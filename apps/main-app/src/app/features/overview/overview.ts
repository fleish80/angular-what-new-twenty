import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-overview',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Angular 20 — What’s New</mat-card-title>
        <mat-card-subtitle>Explore features via the sections below</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <mat-nav-list>
          <a mat-list-item [routerLink]="['/signals']">
            <mat-icon matListItemIcon>bolt</mat-icon>
            <span matListItemTitle>Signals, &#64;input(), &#64;output(), &#64;model(), &#64;computed()</span>
            <span matListItemLine>Signal-based component APIs</span>
          </a>
          <a mat-list-item [routerLink]="['/io-model']">
            <mat-icon matListItemIcon>person</mat-icon>
            <span matListItemTitle>Inputs / Models / Outputs</span>
            <span matListItemLine>Child component using &#64;input, &#64;model, &#64;output</span>
          </a>
          <a mat-list-item [routerLink]="['/control-flow']">
            <mat-icon matListItemIcon>sync_alt</mat-icon>
            <span matListItemTitle>New Control Flow</span>
            <span matListItemLine>&#64;if, &#64;for, &#64;switch with track functions</span>
          </a>
          <a mat-list-item [routerLink]="['/defer']">
            <mat-icon matListItemIcon>hourglass_empty</mat-icon>
            <span matListItemTitle>Deferrable Views</span>
            <span matListItemLine>&#64;defer with placeholder and loading states</span>
          </a>
          <a mat-list-item [routerLink]="['/view-transitions']">
            <mat-icon matListItemIcon>animation</mat-icon>
            <span matListItemTitle>View Transitions</span>
            <span matListItemLine>Route-level transitions</span>
          </a>
          <a mat-list-item [routerLink]="['/material']">
            <mat-icon matListItemIcon>palette</mat-icon>
            <span matListItemTitle>Material v20</span>
            <span matListItemLine>Updated components & theming</span>
          </a>
          <a mat-list-item [routerLink]="['/tagged-templates']">
            <mat-icon matListItemIcon>local_offer</mat-icon>
            <span matListItemTitle>Tagged Templates</span>
            <span matListItemLine>Tagged template literal processing demo</span>
          </a>
        </mat-nav-list>
      </mat-card-content>
      <mat-card-actions>
        <a mat-button color="primary" href="https://angular.dev" target="_blank" rel="noreferrer">
          <mat-icon>open_in_new</mat-icon>
          Docs
        </a>
      </mat-card-actions>
    </mat-card>
  `,
  imports: [RouterLink, MatCardModule, MatListModule, MatIconModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {}


