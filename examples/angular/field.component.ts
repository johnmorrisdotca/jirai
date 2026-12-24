import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

@Component({
  selector: "app-field",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class FieldComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private field?: ReturnType<typeof mountJirai>;
  constructor() {
    afterNextRender(() => {
      this.field = mountJirai(this.box.nativeElement, {
        settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" },
        material: "wood",
      });
    });
  }
  ngOnDestroy() {
    this.field?.destroy();
  }
}
