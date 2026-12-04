import { test, expect } from '../../../fixtures/apiFixtures';

test('Complete API chaining - Booking', { tag: ["@regression"] }, async ({ api }) => {

    // STEP 1: Authentication

    console.log('STEP 1: Generating authentication token');

    const authResponse = await api.post('/auth', {

        username: process.env.API_USERNAME,
        password: process.env.API_PASSWORD

    });

    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();

    console.log('Authentication response:', authBody);

    const token = authBody.token;

    expect(token).toBeTruthy();

    console.log('Authentication successful');


    // STEP 2: Create booking

    console.log('STEP 2: Creating booking');

    const bookingPayload = {

        firstname: 'Lakshmi',
        lastname: 'Tester',
        totalprice: 1500,
        depositpaid: true,

        bookingdates: {
            checkin: '2026-12-01',
            checkout: '2026-12-05'
        },

        additionalneeds: 'Breakfast'

    };

    const createResponse = await api.post(
        '/booking',
        bookingPayload
    );

    expect(createResponse.status()).toBe(200);

    const createBody = await createResponse.json();

    const bookingId = createBody.bookingid;

    expect(bookingId).toBeTruthy();

    console.log('Booking created successfully');
    console.log('Booking ID:', bookingId);


    // STEP 3: Get booking details

    console.log('STEP 3: Getting booking details');

    const getResponse = await api.get(`/booking/${bookingId}`);

    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    expect(getBody.firstname).toBe('Lakshmi');

    expect(getBody.lastname).toBe('Tester');

    console.log('Booking details verified');


    // STEP 4: Update booking

    console.log('STEP 4: Updating booking');

    const updatedPayload = {

        firstname: 'LakshmiUpdated',
        lastname: 'AutomationTester',
        totalprice: 2000,
        depositpaid: false,

        bookingdates: {
            checkin: '2026-12-10',
            checkout: '2026-12-15'
        },

        additionalneeds: 'Lunch'

    };

    const updateResponse = await api.put(
        `/booking/${bookingId}`,
        updatedPayload,
        token
    );

    console.log('PUT Status:', updateResponse.status());

    expect(updateResponse.status()).toBe(200);

    const updateBody = await updateResponse.json();

    expect(updateBody.firstname).toBe('LakshmiUpdated');

    expect(updateBody.totalprice).toBe(2000);

    console.log('Booking updated successfully');


    // STEP 5: Verify updated booking

    console.log('STEP 5: Verifying updated booking');

    const verifyResponse = await api.get(`/booking/${bookingId}`);

    expect(verifyResponse.status()).toBe(200);

    const verifyBody = await verifyResponse.json();

    expect(verifyBody.firstname).toBe('LakshmiUpdated');

    expect(verifyBody.lastname).toBe('AutomationTester');

    expect(verifyBody.totalprice).toBe(2000);

    expect(verifyBody.additionalneeds).toBe('Lunch');

    console.log('Updated booking verified successfully');


    // STEP 6: Delete booking

    console.log('STEP 6: Deleting booking');

    const deleteResponse = await api.delete(
        `/booking/${bookingId}`,
        token
    );

    expect(deleteResponse.status()).toBe(201);

    console.log('Booking deleted successfully');


    // STEP 7: Verify deleted booking

    console.log('STEP 7: Verifying deleted booking');

    const deletedResponse = await api.get(`/booking/${bookingId}`);

    expect(deletedResponse.status()).toBe(404);

    console.log('Deleted booking verified successfully');

});