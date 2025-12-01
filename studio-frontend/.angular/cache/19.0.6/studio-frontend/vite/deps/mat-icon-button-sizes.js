import {
  Directive,
  ElementRef,
  NgModule,
  setClassMetadata,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject
} from "./chunk-G2W5JZZ7.js";
import "./chunk-AFUZPXFM.js";
import "./chunk-CGBIJRYX.js";
import "./chunk-DGVHA3AU.js";
import "./chunk-UL2P3LPA.js";

// node_modules/mat-icon-button-sizes/fesm2020/mat-icon-button-sizes.mjs
var MatLargeIconButtonDirective = class {
  constructor(elementRef) {
    this.elementRef = elementRef;
    elementRef.nativeElement.classList.add("mat-large-icon-button");
  }
};
MatLargeIconButtonDirective.ɵfac = function MatLargeIconButtonDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || MatLargeIconButtonDirective)(ɵɵdirectiveInject(ElementRef));
};
MatLargeIconButtonDirective.ɵdir = ɵɵdefineDirective({
  type: MatLargeIconButtonDirective,
  selectors: [["button", "mat-large-icon-button", ""]],
  standalone: false
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatLargeIconButtonDirective, [{
    type: Directive,
    args: [{
      selector: "button[mat-large-icon-button]"
    }]
  }], function() {
    return [{
      type: ElementRef
    }];
  }, null);
})();
var MatMediumIconButtonDirective = class {
  constructor(elementRef) {
    this.elementRef = elementRef;
    elementRef.nativeElement.classList.add("mat-medium-icon-button");
  }
};
MatMediumIconButtonDirective.ɵfac = function MatMediumIconButtonDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || MatMediumIconButtonDirective)(ɵɵdirectiveInject(ElementRef));
};
MatMediumIconButtonDirective.ɵdir = ɵɵdefineDirective({
  type: MatMediumIconButtonDirective,
  selectors: [["button", "mat-medium-icon-button", ""]],
  standalone: false
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatMediumIconButtonDirective, [{
    type: Directive,
    args: [{
      selector: "button[mat-medium-icon-button]"
    }]
  }], function() {
    return [{
      type: ElementRef
    }];
  }, null);
})();
var MatSmallIconButtonDirective = class {
  constructor(elementRef) {
    this.elementRef = elementRef;
    elementRef.nativeElement.classList.add("mat-small-icon-button");
  }
};
MatSmallIconButtonDirective.ɵfac = function MatSmallIconButtonDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || MatSmallIconButtonDirective)(ɵɵdirectiveInject(ElementRef));
};
MatSmallIconButtonDirective.ɵdir = ɵɵdefineDirective({
  type: MatSmallIconButtonDirective,
  selectors: [["button", "mat-small-icon-button", ""]],
  standalone: false
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSmallIconButtonDirective, [{
    type: Directive,
    args: [{
      selector: "button[mat-small-icon-button]"
    }]
  }], function() {
    return [{
      type: ElementRef
    }];
  }, null);
})();
var MatTinyIconButtonDirective = class {
  constructor(elementRef) {
    this.elementRef = elementRef;
    elementRef.nativeElement.classList.add("mat-tiny-icon-button");
  }
};
MatTinyIconButtonDirective.ɵfac = function MatTinyIconButtonDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || MatTinyIconButtonDirective)(ɵɵdirectiveInject(ElementRef));
};
MatTinyIconButtonDirective.ɵdir = ɵɵdefineDirective({
  type: MatTinyIconButtonDirective,
  selectors: [["button", "mat-tiny-icon-button", ""]],
  standalone: false
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTinyIconButtonDirective, [{
    type: Directive,
    args: [{
      selector: "button[mat-tiny-icon-button]"
    }]
  }], function() {
    return [{
      type: ElementRef
    }];
  }, null);
})();
var MatIconButtonSizesModule = class {
};
MatIconButtonSizesModule.ɵfac = function MatIconButtonSizesModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || MatIconButtonSizesModule)();
};
MatIconButtonSizesModule.ɵmod = ɵɵdefineNgModule({
  type: MatIconButtonSizesModule,
  declarations: [MatLargeIconButtonDirective, MatMediumIconButtonDirective, MatSmallIconButtonDirective, MatTinyIconButtonDirective],
  exports: [MatLargeIconButtonDirective, MatMediumIconButtonDirective, MatSmallIconButtonDirective, MatTinyIconButtonDirective]
});
MatIconButtonSizesModule.ɵinj = ɵɵdefineInjector({});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatIconButtonSizesModule, [{
    type: NgModule,
    args: [{
      declarations: [MatLargeIconButtonDirective, MatMediumIconButtonDirective, MatSmallIconButtonDirective, MatTinyIconButtonDirective],
      imports: [],
      exports: [MatLargeIconButtonDirective, MatMediumIconButtonDirective, MatSmallIconButtonDirective, MatTinyIconButtonDirective]
    }]
  }], null, null);
})();
export {
  MatIconButtonSizesModule,
  MatLargeIconButtonDirective,
  MatMediumIconButtonDirective,
  MatSmallIconButtonDirective,
  MatTinyIconButtonDirective
};
//# sourceMappingURL=mat-icon-button-sizes.js.map
