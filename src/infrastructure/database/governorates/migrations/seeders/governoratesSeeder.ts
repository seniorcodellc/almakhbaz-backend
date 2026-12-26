import path from 'path';
import fs from 'fs';

import GovernorateModel from '../../model/governorateModel.js';
import { deleteAll, insertAll } from '../../../../../shared/utils/seederUtils.js';

const dataPath = path.join(import.meta.dirname, '../dummyData/governoratesData.json');
const jsonGovernorates = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const target = { model: GovernorateModel, label: 'Governorates' };

async function run(): Promise<void> {
    const flag = process.argv[2];

    if (flag === '-d') {
        await deleteAll(target);
    } else if (flag === '-i') {
        await insertAll(target, jsonGovernorates);
    } else {
        console.error('Usage: tsx governoratesSeeder.ts <-d | -i>');
        process.exitCode = 1;
    }
}

run().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
