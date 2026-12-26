import path from 'path';
import fs from 'fs';

import BakeryWorkerSpecialityModel from '../../model/bakeryWorkerSpecialityModel.js';
import { deleteAll, insertAll } from '../../../../../shared/utils/seederUtils.js';

const dataPath = path.join(import.meta.dirname, '../dummyData/bakeryWorkerSpecialitiesData.json');
const jsonBakeryWorkerSpecialities = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const target = { model: BakeryWorkerSpecialityModel, label: 'Bakery Worker Specialities' };

async function run(): Promise<void> {
    const flag = process.argv[2];

    if (flag === '-d') {
        await deleteAll(target);
    } else if (flag === '-i') {
        await insertAll(target, jsonBakeryWorkerSpecialities);
    } else {
        console.error('Usage: tsx bakeryWorkerSpecialitiesSeeder.ts <-d | -i>');
        process.exitCode = 1;
    }
}

run().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
