import { discoverLength, extractValue } from "./extractor.js";

(async () => {
    try {
        const length = await discoverLength();
        const value = await extractValue(length);

        console.log("\n=======================");
        console.log("Extracted Value:", value);
        console.log("=======================\n");

    } catch (error) {
        console.error("Error:", error.message);
    }
})();
