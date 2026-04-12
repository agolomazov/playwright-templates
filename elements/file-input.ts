import * as allure from 'allure-js-commons';

import { BaseElement } from './base';

export class FileInput extends BaseElement {
    get typeOf(): string {
        return 'FileInput';
    }

    async setInputFile(file: string, nth: number = 0): Promise<void> {
        await allure.step(`Выбираем файл ${this.typeOf} "${this.name}"`, async () => {
            const locator = await this.getLocator(nth);
            await locator.setInputFiles(file);
        })
    }
}