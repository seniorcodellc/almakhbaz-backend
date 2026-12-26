import fs from 'fs';
import path from 'path';

import BakeryWorkerModel from '../../model/bakeryWorkerModel.js';
import { deleteAll, insertAll } from '../../../../../shared/utils/seederUtils.js';

const dataPath = path.join(import.meta.dirname, '../dummyData/bakeryWorkersData.json');
const jsonBakeryWorkers = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const target = { model: BakeryWorkerModel, label: 'Bakery Workers' };

async function run(): Promise<void> {
    const flag = process.argv[2];

    if (flag === '-d') {
        await deleteAll(target);
    } else if (flag === '-i') {
        await insertAll(target, jsonBakeryWorkers);
    } else {
        console.error('Usage: tsx bakeryWorkersSeeder.ts <-d | -i>');
        process.exitCode = 1;
    }
}

run().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
