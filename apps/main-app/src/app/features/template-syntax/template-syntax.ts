import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-template-syntax',
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Template Syntax Enhancements</mat-card-title>
        <mat-card-subtitle>Exponentiation, 'in' operator, template literals, void operator</mat-card-subtitle>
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

        <div class="row">
          <!-- Angular 20 enables the JS 'void' operator in templates.
               'void <expr>' evaluates <expr> and yields undefined. 'void 0' is a common idiom for undefined. -->
          <p>void 0 === undefined: {{ (void 0) === undefined }}</p>
        </div>

        <div class="row">
          <!-- Why 'void'? In Angular templates, if an event binding expression returns false,
               Angular will call event.preventDefault() for that event. Using 'void <expr>'
               evaluates the expression but forces the binding to yield undefined, ensuring
               no accidental preventDefault — useful for links, form submits, etc. -->
          <!-- The final new operator is void. Use it to explicitly ignore the return value of a bound listener, preventing unintentional calls to event.preventDefault() if your handler returns false. -->
          <!-- Without void: computeAndReturn() returns a number; we pass that value to lastReturn.set(...) -->
          <button mat-raised-button color="primary" (click)="lastReturn.set(computeAndReturn())">Call without void</button>
          <!-- With void: 'void computeAndReturn()' evaluates the call but yields undefined,
               so lastReturn.set(undefined) runs and lastReturn becomes undefined. This also
               prevents Angular from calling event.preventDefault() if the handler were to
               return false. -->
          <button mat-stroked-button color="accent" (click)="lastReturn.set(void computeAndReturn())">Call with void</button>
          <span>Last return: {{ lastReturn() ?? 'undefined' }}</span>
        </div>
        <!-- Note: If you have a component property named 'void', reference it as 'this.void' in templates
             to disambiguate from the operator. -->
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
  `,
  ],
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemplateSyntaxComponent {
  protected num = signal(2);
  protected user: Record<string, unknown> = { name: 'Ada', role: 'Admin' };
  protected hasName = computed(() => 'name' in this.user);
  protected dynamicClass = computed(() => `demo-class-${this.num()}`);
  // Holds the last observed return value. When using 'void', this becomes undefined; otherwise it's the computed number.
  protected lastReturn = signal<number | undefined>(undefined);

  // Returns a computed number; used to demonstrate using the return value vs discarding it with 'void'.
  protected computeAndReturn(): number {
    return this.num() ** 2;
  }
}


