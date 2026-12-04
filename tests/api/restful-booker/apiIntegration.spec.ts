
import { test, expect } from '../../../fixtures/apiFixtures';

const bookingData = {
    firstname: 'Jim',
    lastname: 'Brown',
    totalprice: 111,
    depositpaid: true,
    bookingdates: {
        checkin: '2018-01-01',
        checkout: '2019-01-01'
    },
    additionalneeds: 'Breakfast'
};

const updatedBookingData = {
    ...bookingData,
    firstname: 'Lakshmi',
    totalprice: bookingData.totalprice + 100
};

// Disable retries temporarily while debugging
test.describe.configure({ retries: 0 });

test('API Framework Integration - Booking', { tag: ["@regression"] }, async ({ api }) => {

    console.log('API Framework Integration Started');

    // STEP 1: AUTHENTICATION

    console.log('STEP 1: Authentication');

    const authResponse = await api.post('/auth', {
        username: process.env.API_USERNAME!,
        password: process.env.API_PASSWORD!
    });
    expect(authResponse.status()).toBe(200);

    const authData = await authResponse.json();
    const token = authData.token;

    expect(token).toBeTruthy();

    console.log('Authentication successful');
    console.log('Token available:', Boolean(token));


    // STEP 2: CREATE BOOKING

    console.log('STEP 2: Creating booking');

    const createResponse = await api.post(
        '/booking',
        bookingData
    );

    expect(createResponse.status()).toBe(200);

    const createData = await createResponse.json();

    const bookingId = createData.bookingid;

    expect(bookingId).toBeTruthy();

    console.log('Booking created:', bookingId);


    // STEP 3: GET BOOKING

    console.log('STEP 3: Getting booking details');

    const getResponse = await api.get(
        `/booking/${bookingId}`
    );

    expect(getResponse.status()).toBe(200);

    const getData = await getResponse.json();

    expect(getData.firstname).toBe(bookingData.firstname);
    expect(getData.lastname).toBe(bookingData.lastname);

    console.log('Booking verified');


    // STEP 4: PUT - UPDATE BOOKING

    console.log('STEP 4: Updating booking');

    const updateResponse = await api.put(
        `/booking/${bookingId}`,
        updatedBookingData,
        token
    );

    console.log('PUT Status:', updateResponse.status());

    expect(updateResponse.status()).toBe(200);

    console.log('Booking updated successfully');


    // STEP 5: VERIFY PUT UPDATE

    console.log('STEP 5: Verifying updated booking');

    const verifyResponse = await api.get(
        `/booking/${bookingId}`
    );

    expect(verifyResponse.status()).toBe(200);

    const verifyData = await verifyResponse.json();

    expect(verifyData.firstname).toBe(updatedBookingData.firstname);
    expect(verifyData.lastname).toBe(updatedBookingData.lastname);
    expect(verifyData.totalprice).toBe(updatedBookingData.totalprice);

    console.log('Updated booking verified');


    // STEP 6: PATCH - PARTIAL UPDATE

    console.log('STEP 6: Updating booking using PATCH');

    const patchResponse = await api.patch(
        `/booking/${bookingId}`,
        {
            firstname: 'Lakshmi Updated'
        },
        token
    );

    console.log('PATCH Status:', patchResponse.status());

    expect(patchResponse.status()).toBe(200);

    console.log('PATCH successful');


    // STEP 7: VERIFY PATCH UPDATE

    console.log('STEP 7: Verifying PATCH');

    const patchGetResponse = await api.get(
        `/booking/${bookingId}`
    );

    expect(patchGetResponse.status()).toBe(200);

    const patchData = await patchGetResponse.json();

    expect(patchData.firstname).toBe('Lakshmi Updated');
    expect(patchData.lastname).toBe(updatedBookingData.lastname);

    console.log('PATCH changes verified');


    // STEP 8: DELETE BOOKING

    console.log('STEP 8: Deleting booking');

    const deleteResponse = await api.delete(
        `/booking/${bookingId}`,
        token
    );

    console.log('DELETE Status:', deleteResponse.status());

    expect(deleteResponse.status()).toBe(201);

    console.log('Booking deleted successfully');


    // STEP 9: VERIFY DELETION

    console.log('STEP 9: Verifying deletion');

    const finalResponse = await api.get(
        `/booking/${bookingId}`
    );

    expect(finalResponse.status()).toBe(404);

    console.log('Booking deletion verified');

    console.log('API Framework Integration Completed');

});
