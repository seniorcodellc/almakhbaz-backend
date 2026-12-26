import path from 'path'; import fs from 'fs';

import BakeryTypeModel from "../../model/bakeryTypeModel.js";

import { deleteAll, insertAll } from '../../../../../shared/utils/seederUtils.js';
const dataPath = path.join(import.meta.dirname, '../dummyData/bakeryTypesData.json');
const jsonBakeryTypes = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const target = { model: BakeryTypeModel, label: 'Bakery Types' };

async function run(): Promise<void> {
    const flag = process.argv[2];

    if (flag === '-d') {
        await deleteAll(target);
    } else if (flag === '-i') {
        await insertAll(target, jsonBakeryTypes);
    } else {
        console.error('Usage: tsx bakeryTypesSeeder.ts <-d | -i>');
        process.exitCode = 1;
    }
}

run().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});