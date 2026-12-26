import fs from "fs";

export async function readPayload(fileName: string): Promise<any> {

    return JSON.parse(fs.readFileSync(`src/apiData/${fileName}.json`, 'utf-8'));

}