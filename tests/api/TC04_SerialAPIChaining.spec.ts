/*
API Chaining - when we send ouput/response of one request as an input to another API/request.
e.g.
1. Create Booking (POST) --> bookingId --> same id is used in getBookingDetails API
2. Create Booking (POST) --> bookingId + generate token --> same id is used in fullUpdate, partialUpdate, deleteBooking APIs.

Temporary solution
------------------
Test suite & we can run this in sequence: serial property.
*/

import { test, expect, APIResponse } from "@playwright/test";
import { readPayload } from "../../src/utility/jsonUtility.js";

let baseApiUrl = process.env.API_BASE_URL!;
let bookingId: number; //declaing as a global variable for reuse
let apiToken: string;

test.describe.serial('This is API chaining', () => {

    test("Test for POST: Create a new booking", async ({ request }) => {

        let payload = await readPayload("postData");

        let response: APIResponse = await request.post(`${baseApiUrl}/booking`, { headers: { "Content-Type": "application/json" }, data: payload });

        expect(response.status()).toBe(200);

        //How to get json payload
        let jsonResponse = await response.json(); //Returns the JSON representation of response body.
        console.log("JSON type of response: ", jsonResponse);


        //Get the bookingId
        bookingId = jsonResponse.bookingid;
        console.log("A new booking is created with bookingId: " + bookingId);

    })

    test("Test for GET: Get the booking details", async ({ request }) => {

        let response: APIResponse = await request.get(`${baseApiUrl}/booking/${bookingId}`);
        expect(response.status()).toBe(200);
        console.log("Status code is: " + response.status());

        let jsonResponse = await response.json();
        console.log("JSON type of response validated using same bookingId: ", jsonResponse);

    })

    test("Test for POST: Create token for update & delete", async ({ request }) => {

        let payload = await readPayload("authData");
        let response: APIResponse = await request.post(`${baseApiUrl}/auth`, { headers: { "Content-Type": "application/json" }, data: payload });

        expect(response.status()).toBe(200);
        console.log("Status code is: " + response.status());

        //How to get json response
        let jsonResponse = await response.json(); //Returns the JSON representation of response body.
        // console.log("JSON type of response: ", jsonResponse);

        //Get the token
        apiToken = jsonResponse.token;
        console.log("Token is created: " + apiToken);

    })

    test("Test for PUT: full content update", async ({ request }) => {

        let payload = await readPayload("putData");
        let response: APIResponse = await request.put(`${baseApiUrl}/booking/${bookingId}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Cookie': `token=${apiToken}`
                }, data: payload
            });

        expect(response.status()).toBe(200);
        console.log("Status code is: " + response.status());

        //How to get json response
        let jsonResponse = await response.json(); //Returns the JSON representation of response body.
        console.log("JSON type of response with full update: ", jsonResponse);

        expect(jsonResponse.firstname).toBe("Ganesh");
        console.log("First name matched! : " + jsonResponse.firstname);

    })

    test("Test for PATCH: partial content update", async ({ request }) => {

        let payload = await readPayload("patchData");
        let response: APIResponse = await request.put(`${baseApiUrl}/booking/${bookingId}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Cookie': `token=${apiToken}`
                }, data: payload
            });

        expect(response.status()).toBe(200);
        console.log("Status code is: " + response.status());

        //How to get json response
        let jsonResponse = await response.json(); //Returns the JSON representation of response body.
        console.log("JSON type of response with full update: ", jsonResponse);

        expect(jsonResponse.firstname).toBe("Spruha");
        console.log("First name matched! : " + jsonResponse.firstname);

    })

    test("Test for Delete: partial content update", async ({ request }) => {

        let response: APIResponse = await request.delete(`${baseApiUrl}/booking/${bookingId}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Cookie': `token=${apiToken}`
                }
            });

        expect(response.status()).toBe(201);
        console.log("Status code is: " + response.status());
        console.log(`${bookingId} is deleted successfully.`);

    })

})