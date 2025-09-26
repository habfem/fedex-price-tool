const { getPrice } = require('./fedex-price-tool');

const testCases = [
    "FedEx 2Day, Zone 5, 3 lb",
    "Standard Overnight, z2, 10 lbs, other packaging",
    "Express Saver Z8 1 lb",
    "Ground Z6 12 lb",
    "Home Delivery zone 3 5 lb",
    "2Day z5 3lb",
    "Overnight zone 2 10 pounds"
];

async function runDemo() {
    console.log("FedEx Price Lookup Demo");
    console.log("=".repeat(50));

    for (let i = 0; i < testCases.length; i++) {
        const price = await getPrice(testCases[i]);
        if (price) {
            console.log(`${i + 1}. '${testCases[i]}' -> $${price}`);
        } else {
            console.log(`${i + 1}. '${testCases[i]}' -> Not found`);
        }
    }

    console.log("=".repeat(50));
}

runDemo();