import { BaseElement } from "./base";

export class TextElement extends BaseElement {
    get typeOf(): string {
        return 'text';
    }
}