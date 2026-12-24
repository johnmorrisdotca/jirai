import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { FieldComponent } from "./field.component";

void bootstrapApplication(FieldComponent, { providers: [provideZonelessChangeDetection()] });
