import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';
import 'zone.js';

function bootstrap(context: BootstrapContext) {
    return bootstrapApplication(App, config, context);
}

export default bootstrap;
