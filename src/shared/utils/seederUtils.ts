import path from 'path';
import dotenv from 'dotenv';
import 'colors';
import connectToDatabase from '../../config/database.js';
import { printGreen, printRed } from '../../shared/utils/printColors.js';
import type { Model } from 'mongoose';
dotenv.config({ path: path.resolve(import.meta.dirname, '../../../.env') });
interface DeleteAllOptions<TDoc = any>{
    model: Model<TDoc>;
    label: string;
}

export async function deleteAll<TDoc = any>({model, label}: DeleteAllOptions<TDoc>) {
    await connectToDatabase(process.env.DB_URI);
    try {
        await model.deleteMany({});
        printGreen(label, 'All documents deleted successfully');
        process.exit(0);
    } catch(error) {
        printRed(label, `Error deleting all ${label.toLowerCase()}: ${error}`);
        process.exit(1);
    }
    
}
export async function insertAll<TDoc = any>({ model, label }: DeleteAllOptions<TDoc>,data: any[]) {
    try {
        await connectToDatabase(process.env.DB_URI);
        await model.insertMany(data);
        printGreen(label, 'Documents inserted successfully');
        process.exit();
    } catch (error) {
        printRed(label, `Error seeding ${label.toLowerCase()}: ${error}`);
        process.exit(1);
    }
};

