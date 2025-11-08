import sharp from 'sharp'
import fs from 'fs/promises';

const sizes = [320, 640, 1024, 1920];

export async function createImageDirectories(directory) {
    try {
        await fs.access(directory); // Check if directory exists (async)
        console.log(`Directory already exists: ${directory}`);
    } catch (err) {  // Directory doesn't exist, so create it.
        try {
            await fs.mkdir(directory, { recursive: true }); // Use fs.promises.mkdir with await
            console.log(`Directory created: ${directory}`);
        } catch (mkdirErr) {
            console.error(`Error creating directory ${directory}:`, mkdirErr);
            throw mkdirErr; // Re-throw for handling outside
        }
    }
}

export async function convertToWebp(inputPath, outputPath, width) { // Include pictureNumber
    try {
        const outPath = `${outputPath}/img-${width}.webp`;
        await sharp(inputPath) // inputPath should be the full path to the image
            .resize({ width }) // Shorthand for { width: width }
            .webp({ quality: 85 })
            .toFile(outPath);
        console.log(`Converted to WebP: ${outPath}`);
    } catch (error) {
        console.error(`Error converting to WebP: ${error}`);
        throw error; // Re-throw for handling outside
    }
}

export async function convertToAvif(inputPath, outputPath) {
    try {
        await sharp(inputPath)
            .resize({ width: 1920 })
            .avif({ quality: 80 })
            .toFile(outputPath);
        console.log(`Converted to avif: ${outputPath}`);
    } catch (error) {
        console.error(`Error converting to avif: ${error}`);
    }
}

export async function convertToJpeg(inputPath, outputPath) {
    try {
        await sharp(inputPath)
            .jpeg({ quality: 80 })
            .toFile(outputPath);
        console.log(`Converted to Jpeg: ${outputPath}`);
    } catch (error) {
        console.error(`Error converting to Jpeg: ${error}`);
    }
}