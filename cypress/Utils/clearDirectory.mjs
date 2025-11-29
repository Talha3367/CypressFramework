import fsExtra from 'fs-extra';
import path from 'path';

/**
 * Empty a folder safely.
 * @param {string} folderPath - Relative path from src folder to clear.
 */
const emptyFolder = async (folderPath) => {
    try {
        const __dirname = path.resolve(path.dirname(''));
        let fPath = path.join(path.join(__dirname, './src'), folderPath);
        await fsExtra.emptyDir(fPath);
        console.log(fPath + ' ==> Cleared!');
    } catch (err) {
        console.log(err);
    }
};

// Run the function for default folders
emptyFolder("../Screenshots");
emptyFolder("../Data/Download");
