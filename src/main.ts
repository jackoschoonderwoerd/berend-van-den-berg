import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
    .catch((err) => console.error(err));

//   if (localStorage.getItem('eruda') === 'on') {
//     import('eruda').then(eruda => {
//         eruda.default.init();
//     });
// }
