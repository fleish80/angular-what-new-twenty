import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';



@Component({
  standalone: true,
  selector: 'app-tagged-templates',
  templateUrl: './tagged-templates.component.html',
  styles: [
    `
    .row { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
    p strong { color: var(--mat-sys-primary); font-weight: 600; }
  `,
  ],
  imports: [MatCardModule, MatFormFieldModule, MatInputModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaggedTemplatesComponent {
  protected name = signal('Ada');
  protected age = signal(36);

  highlight(parts: TemplateStringsArray, ...values: unknown[]): string {
    console.log('parts', parts);
    console.log('values', values);
    let result = '';
    for (let i = 0; i < parts.length; i++) {
      result += parts[i];
      if (i < values.length) {
        result += `<strong>${String(values[i])}</strong>`;
      }
    }
    return result;
  }
}


