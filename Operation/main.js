import PDFManager from "./pdf_render.js";
import SQLManager from "./sqlmanager.ts";
import { TagFactory } from "./tags.ts";
import { readFile } from 'node:fs/promises';

//const sleepTimeMS = 1000; // 1 second

//PDFManager.generatePDF('./datafiles/example_datafile.json');

const tagFactory = new TagFactory();
let triggerTags = [];
let parameterTags = [];

const sqlInstance = new SQLManager('localhost',5432,'postgres','1','postgres');

async function initializeTags() {
    triggerTags = [];
    parameterTags = [];

    const data = await readFile('../Configuration/config/opc_tags_example.json', 'utf-8');
    const tagsConfig = JSON.parse(data);
    console.log(tagsConfig);

    for (const tagConfig of tagsConfig.triggerTags) {
        const triggerTag = tagFactory.createTag(
                            tagConfig.tag_name,
                            '',
                            tagConfig.tagType,
                            false);
        triggerTags.push(triggerTag);
    }

    for (const tagConfig of tagsConfig.parameter_tags) {
        const parameterTag = tagFactory.createParameterTag(tagConfig);
        parameterTags.push(parameterTag);
    }

    console.log('Trigger Tags:', triggerTags);
    console.log('Parameter Tags:', parameterTags);

}    

async function initialize(){
    // Check if the SQL connection is successful
    const sqlStatus = sqlInstance.checkConnection();
    if (sqlStatus) {
        console.log('SQL connection successful.');
    } else {
        console.error('SQL connection failed.');
    }

    await initializeTags();
    
}

initialize();