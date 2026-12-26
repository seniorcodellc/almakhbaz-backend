import path from 'path';
import fs from 'fs';

import CityModel from '../../model/cityModel.js';
import GovernorateModel from '../../../governorates/model/governorateModel.js';
import connectToDatabase from '../../../../../config/database.js';
import { deleteAll, insertAll } from '../../../../../shared/utils/seederUtils.js';

const dataPath = path.join(import.meta.dirname, '../dummyData/citiesData.json');
const jsonCities: { governorate: string; cities: string[] }[] = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const target = { model: CityModel, label: 'Cities' };

// The JSON refers to governorates by name; swap each for the real ObjectId.
async function resolveCities() {
    await connectToDatabase(process.env.DB_URI);
    const governorates = await GovernorateModel.find().lean();
    const idByName = new Map(governorates.map((g: any) => [g.name, g._id]));
    return jsonCities.flatMap(({ governorate, cities }) => {
        const id = idByName.get(governorate);
        if (!id) {
            throw new Error(`Governorate "${governorate}" not found. Run "npm run seed:governorates" first.`);
        }
        return cities.map((name) => ({ governorate: id, name }));
    });
}

async function run(): Promise<void> {
    const flag = process.argv[2];

    if (flag === '-d') {
        await deleteAll(target);
    } else if (flag === '-i') {
        await insertAll(target, await resolveCities());
    } else {
        console.error('Usage: tsx citiesSeeder.ts <-d | -i>');
        process.exitCode = 1;
    }
}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});
