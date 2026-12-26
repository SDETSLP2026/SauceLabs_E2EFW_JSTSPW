import { test, expect, APIResponse } from "@playwright/test";
import { log } from "reporting-labs";

// let baseApiUrl = "https://restful-booker.herokuapp.com";

let baseApiUrl = process.env.API_BASE_URL!; // We can use this after setting it in config folder

test("Test for GET all existing booking ids", async ({ request }) => {

    let response: APIResponse = await request.get("https://restful-booker.herokuapp.com/booking");

    expect(response.status()).toBe(200);
    console.log("Status code is: " + response.status()); //Contains the status code of the response (e.g., 200 for a success).

    expect(response.statusText()).toBe("OK");
    console.log("Status message is: " + response.statusText()); //Contains the status text of the response (e.g. usually an "OK" for a success).

    //To get the JSON body
    let jsonResponse = await response.json(); //Returns the JSON representation of response body.
    console.log("JSON type of response: ", jsonResponse);

    //To get the text response
    let rawResponse = await response.text(); //Returns the text representation of response body.
    console.log("TEXT type of response: ", rawResponse);

})

test("Test for GET all existing booking ids using baseApiUrl", async ({ request }) => {

    // let response: APIResponse = await request.get(`${baseApiUrl}/booking`);
    let response: APIResponse = await request.get(`${baseApiUrl}/booking`);

    expect(response.status()).toBe(200);
    console.log("Status code is: " + response.status()); //Contains the status code of the response (e.g., 200 for a success).

    expect(response.statusText()).toBe("OK");
    console.log("Status message is: " + response.statusText()); //Contains the status text of the response (e.g. usually an "OK" for a success).

    //To get the JSON body
    let jsonResponse = await response.json(); //Returns the JSON representation of response body.
    console.log("JSON type of response: ", jsonResponse);

    //To get the text response
    let rawResponse = await response.text(); //Returns the text representation of response body.
    console.log("TEXT type of response: ", rawResponse);

})

/*
https://restful-booker.herokuapp.com/booking?firstname=Eric
BaseURL: https://restful-booker.herokuapp.com
Path Parameter: /booking
Query Parameter: ?firstname=Eric -> This points to specific resource which is used to filter records.

To set query parameter => { params: { key: 'value ' } }
e.g. ${baseApiUrl}/booking`, { params: { firstname: 'Josh' } }
*/

test("Test for GET all existing booking ids using path & query parameters", async ({ request }) => {

    // let response: APIResponse = await request.get("https://restful-booker.herokuapp.com/booking?firstname=Eric");
    let response: APIResponse = await request.get(`${baseApiUrl}/booking`, { params: { firstname: 'Josh' } });

    //To get the JSON body
    let jsonResponse = await response.json(); //Returns the JSON representation of response body.
    console.log("JSON type of response: ", jsonResponse);

})

//==================================================================================================================

test("Test for GET - RestAPIDev app with multiple parameters", async ({ request }) => {

    // request.get("https://api.restful-api.dev/objects?id=2&id=4");

    let parameters = new URLSearchParams();
    parameters.append("id", "2");
    parameters.append("id", "4");

    let response: APIResponse = await request.get(`https://api.restful-api.dev/objects?${parameters.toString()}`);

    //To get the JSON body
    let jsonResponse = await response.json(); //Returns the JSON representation of response body.
    console.log("JSON type of response: ", jsonResponse);

})