import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'chart',
    loadComponent: () => import('./chart/chart-playground'),
    data: {
      name: 'Charts: Wrapper',
      icon: 'data-bar-horizontal',
      library: 'charts',
    },
  },
  {
    path: 'chart-bar',
    loadComponent: () => import('./chart-bar/chart-bar-playground'),
    data: {
      name: 'Charts: Bar Chart',
      icon: 'data-bar-horizontal',
      library: 'charts',
    },
  },
  {
    path: 'chart-line',
    loadComponent: () => import('./chart-line/chart-line-playground'),
    data: {
      name: 'Charts: Line Chart',
      icon: 'data-line',
      library: 'charts',
    },
  },
  {
    path: 'chart-pie',
    loadComponent: () => import('./chart-pie/chart-pie-playground'),
    data: {
      name: 'Charts: Pie Chart',
      icon: 'data-pie',
      library: 'charts',
    },
  },
  {
    path: 'chart-line-time-scale',
    loadComponent: () =>
      import('./chart-line-time-scale/chart-line-time-scale-playground'),
    data: {
      name: 'Charts: Line Chart (time axis)',
      icon: 'data-line',
      library: 'charts',
    },
  },
];

export default routes;
