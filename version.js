const fs = require('fs');
const fileName = './aapp.json';
const file = require(fileName);

console.log("Process Args = ", process.argv);
const releaseType = process.argv[2] || "patch";

// Updating the Version
const numberString = file.expo.version?.toString();
const versionParts = numberString.split('.');
const vArray = {
    vMajor: versionParts[0],
    vMinor: versionParts[1],
    vPatch: versionParts[2]
};

// Ios version Update
const iosVersion = file.expo.ios.buildNumber?.toString();
const iosParts = iosVersion.split('.');
const ios = {
    vMajor: iosParts[0],
    vMinor: iosParts[1],
    vPatch: iosParts[2]
};

if (releaseType.includes("patch")) {
    vArray.vPatch = parseFloat(vArray.vPatch) + 1;
    ios.vPatch = parseFloat(ios.vPatch) + 1;
}
if (releaseType.includes("minor")) {
    vArray.vPatch = parseFloat(vArray.vMinor) + 1;
    ios.vPatch = parseFloat(ios.vMinor) + 1;
}
if (releaseType.includes("major")) {
    vArray.vPatch = parseFloat(vArray.vMajor) + 1;
    ios.vPatch = parseFloat(ios.vMajor) + 1;
}

const periodString = ".";

const newVersionNumberString = vArray.vMajor + periodString +
    vArray.vMinor + periodString +
    vArray.vPatch;

const newIosVersionNumberString = ios.vMajor + periodString +
    ios.vMinor + periodString +
    ios.vPatch;

const oldVersion = file.expo.version;
const oldAndroid = file.expo.android.versionCode;
const oldIos = file.expo.ios.buildNumber;


// increment build version
file.expo.version = newVersionNumberString;
file.expo.android.versionCode = file.expo.android.versionCode + 1;
file.expo.ios.buildNumber = newIosVersionNumberString;

fs.writeFile(fileName, JSON.stringify(file, null, 2), function writeJSON(err) {
    if (err) return console.log(err);
    console.log(
        `Updated Versions for release = ${releaseType}`, '\n',
        `🎇 Package level ${oldVersion} to ${file.expo.version}`, '\n',
        `🎇 Android build ${oldAndroid} to ${file.expo.android.versionCode}`, '\n',
        `🎇 IOS build ${oldIos} to ${file.expo.ios.buildNumber}`, '\n',
    );
});