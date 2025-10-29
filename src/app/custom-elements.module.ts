import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

// This module enables Angular to accept unknown custom elements (Web Awesome components)
// without throwing template parse errors.
@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CustomElementsModule {}
