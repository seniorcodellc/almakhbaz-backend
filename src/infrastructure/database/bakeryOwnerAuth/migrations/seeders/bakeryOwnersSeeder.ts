import fs from 'fs';
import path from 'path';

import BakeryModel from '../../model/bakeryOwnerModel.js';
import { deleteAll, insertAll } from '../../../../../shared/utils/seederUtils.js';

const dataPath = path.join(import.meta.dirname, '../dummyData/bakeryOwnersData.json');
const jsonBakeryOwners = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const target = { model: BakeryModel, label: 'Bakery Owners' };

async function run(): Promise<void> {
    const flag = process.argv[2];

    if (flag === '-d') {
        await deleteAll(target);
    } else if (flag === '-i') {
        await insertAll(target, jsonBakeryOwners);
    } else {
        console.error('Usage: tsx bakeryOwnersSeeder.ts <-d | -i>');
        process.exitCode = 1;
    }
}

run().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
