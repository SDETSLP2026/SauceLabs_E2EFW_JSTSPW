import { test, expect, APIResponse } from "@playwright/test";
import { readPayload } from "../../src/utility/jsonUtility.js";

let baseApiUrl = process.env.API_BASE_URL!;

test("Test for POST request with JSON file payload", async ({ request }) => {
    //created - /src/apiData/postData.json - for payload test data
    //created - /src/utility/jsonUtility.js - for reading json data from a file

    let payload = await readPayload("postData");

    let response: APIResponse = await request.post(`${baseApiUrl}/booking`, { headers: { "Content-Type": "application/json" }, data: payload });

    //==================================================
    //The below mentioned code is copy pasted from TC02
    //==================================================


    //Assertions
    expect(response.status()).toBe(200);
    console.log("Status code is: " + response.status());

    //How to get json payload
    let jsonResponse = await response.json(); //Returns the JSON representation of response body.
    console.log("JSON type of response: ", jsonResponse);

    //To validate that the response contains bookingId as a property
    expect(jsonResponse).toHaveProperty("bookingid");


    //booking id is number data type
    //Number: An object that represents a number if any kind
    //expect.any() matches any object instance created from the constructor or a corresponding primitive type. 
    //Use it inside expect(value).toEqual(expected) to perform pattern matching.
    expect(jsonResponse.bookingid).toEqual(expect.any(Number));

    console.log("Booking ID is: " + jsonResponse.bookingid);

    //Validate that the firstname should be of string type
    expect(jsonResponse.booking).toHaveProperty("firstname");
    expect(jsonResponse.booking.firstname).toEqual(expect.any(String));
    console.log("First name is: " + jsonResponse.booking.firstname);

    //Validate that the depositpaid should be of boolean type
    expect(jsonResponse.booking.depositpaid).toEqual(expect.any(Boolean));
    console.log("Deposit paid status is: " + jsonResponse.booking.depositpaid)

    //Validate with values
    expect(jsonResponse.booking.firstname).toBe("Swapnil");
    console.log("First name matched!");

    expect(jsonResponse.booking.bookingdates.checkin).toBe("2026-12-27");
    expect(jsonResponse.booking.bookingdates.checkout).toBe("2026-12-31");
    console.log("Checkin & Checkout dates are matched!");

    //---------------------------------------------------

    /* 
    To validate complete response from server
    toMatchObject() - Compares contents of the value with contents of expected, performing "deep equality" check. 
    Allows extra properties to be present in the value, unlike expect(value).toEqual(expected), so you can check just a subset of object properties.
    When comparing arrays, the number of items must match, and each item is checked recursively.
    */

    expect(jsonResponse.booking).toMatchObject({
        "firstname": "Swapnil",
        "lastname": "Padekar",
        "totalprice": 2027,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2026-12-27",
            "checkout": "2026-12-31"
        },
        "additionalneeds": "Breakfast"
    });
    console.log("Booking object validated!");

    //Booking dates object validation
    //For any sequence/partialmatch - it will work
    expect(jsonResponse.booking.bookingdates).toMatchObject({
        "checkin": "2026-12-27",
        "checkout": "2026-12-31"
    });
    console.log("Bookingdates object values matched!")

})