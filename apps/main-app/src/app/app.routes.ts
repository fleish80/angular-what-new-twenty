import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('./features/overview/overview').then((m) => m.OverviewComponent),
    title: 'Overview',
  },
  {
    path: 'signals',
    loadComponent: () => import('./features/signals/signals').then((m) => m.SignalsComponent),
    title: 'Signals, Inputs/Outputs, Models',
  },
  {
    path: 'io-model',
    loadComponent: () => import('./features/io-model/io-model').then((m) => m.IoModelDemoComponent),
    title: 'Inputs / Models / Outputs Demo',
  },
  {
    path: 'control-flow',
    loadComponent: () => import('./features/control-flow/control-flow').then((m) => m.ControlFlowComponent),
    title: 'New Control Flow',
  },
  {
    path: 'defer',
    loadComponent: () => import('./features/defer/defer').then((m) => m.DeferComponent),
    title: 'Deferrable Views',
  },
  {
    path: 'view-transitions',
    loadComponent: () => import('./features/view-transitions/view-transitions').then((m) => m.ViewTransitionsComponent),
    title: 'View Transitions',
  },
  {
    path: 'material',
    loadComponent: () => import('./features/material/material').then((m) => m.MaterialShowcaseComponent),
    title: 'Material v20',
  },
  {
    path: 'template-syntax',
    loadComponent: () => import('./features/template-syntax/template-syntax').then((m) => m.TemplateSyntaxComponent),
    title: 'Template Syntax',
  },
  {
    path: 'tagged-templates',
    loadComponent: () => import('./features/tagged-templates/tagged-templates').then((m) => m.TaggedTemplatesComponent),
    title: 'Tagged Templates',
  },
  { path: '**', redirectTo: '' },
];
