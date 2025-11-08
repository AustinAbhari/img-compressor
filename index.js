import sharp from 'sharp';
import { convertToWebp, createImageDirectories } from './convert-formats.js';
import fs from 'fs';
import path from 'path'; // Good practice for path manipulation

const directoryPath = './pics'; // Or any other path
const sizes = [320, 640, 1024, 1920];

fs.readdir(directoryPath, async (err, files) => {
    if (err) {
        console.error("Error reading directory:", err);
        return;
    }

    for (const file of files) {
        const pictureNumber = file.match(/\d{4}/)[0];
        const newDirectory = `./exported/${pictureNumber}`; // Full path to the directory
        try {
            await createImageDirectories(newDirectory); // Await directory creation
            const inputPath = `${directoryPath}/${file}`; // Full path to the image

            for (const size of sizes) {
                try {
                    await convertToWebp(inputPath, newDirectory, size); // Await conversion
                } catch (convertError) {
                    console.error(`Error during conversion for ${file}:`, convertError);
                    // Handle the error as needed (e.g., continue to the next size/file)
                }
            }
        } catch (dirError) {
            console.error(`Error processing directory ${file}:`, dirError);
        }
    }
});
