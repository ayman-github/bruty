import fetch from "node-fetch";
import { config } from "./config.js";

export async function sendBooleanRequest(trackingValue) {
    const response = await fetch(config.url, {
        headers: {
            "Cookie": `TrackingId=${trackingValue}; ${config.sessionCookie}`
        }
    });

    const text = await response.text();
    console.log(`Response for payload "${trackingValue}": ${text.includes(config.successIndicator)}`);
    return text.includes(config.successIndicator);
}
