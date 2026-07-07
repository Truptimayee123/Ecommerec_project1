import * as fs from 'fs';

export function getTestData() {
    return JSON.parse(
        fs.readFileSync(
            './testData/registerData.json',
            'utf-8'
        )
    );
}