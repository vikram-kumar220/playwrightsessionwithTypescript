import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { UserPayload } from '../dataModels/userPayload';
test('GET users', async ({ request }) => {
 const response = await request.get('https://reqres.in/api/users?page=2', {
   headers: {
     'x-api-key': 'reqres-free-v1',
     'Content-Type': 'application/json'
   }
 });


 console.log('GET Status:', response.status());
 const body = await response.json();
 console.log('GET Response:', body);


 expect(response.ok()).toBeTruthy();// response.ok() returns true if the HTTP status code is in the 200–299 range.
// expect(response.status()).toBe(200);


 expect(body.data.length).toBeGreaterThan(0);
});
test('DELETE user', async ({ request }) => {
   const response = await request.delete('https://reqres.in/api/users/2', {
     headers: {
       'x-api-key': 'reqres-free-v1',
       'Content-Type': 'application/json'
     }
   });


   expect(response.status()).toBe(204); // No Content
   console.log('DELETE successful with status:', response.status());
 });


test('POST create user', async ({ request }) => {
 const response = await request.post('https://reqres.in/api/users', {
   headers: {
     'x-api-key': 'reqres-free-v1',
     'Content-Type': 'application/json'
   },
   data: {
     name: 'Sidharth',
     job: 'SDET'
   }
 });
console.log('POST Status:', response.status());
 expect(response.status()).toBe(201);


 const body = await response.json();
 console.log('POST Response:', body);
 expect(body.name).toBe('Sidharth');
});
test('PUT update user', async ({ request }) => {
 const response = await request.put('https://reqres.in/api/users/2', {
   headers: {
     'x-api-key': 'reqres-free-v1',
     'Content-Type': 'application/json'
   },
   data: {
     name: 'UpdatedName',
     job: 'QA Lead'
   }
 });


 console.log('PUT Status:', response.status());
 expect(response.ok()).toBeTruthy();


 const body = await response.json();
 console.log('PUT Response:', body);
 expect(body.name).toBe('UpdatedName');
});


test('PATCH update user', async ({ request }) => {
 const response = await request.patch('https://reqres.in/api/users/2', {
   headers: {
     'x-api-key': 'reqres-free-v1',
     'Content-Type': 'application/json'
   },
   data: {
     job: 'Sr. QA Engineer'
   }
 });


 console.log('PATCH Status:', response.status());
 expect(response.ok()).toBeTruthy();


 const body = await response.json();
 console.log('PATCH Response:', body);
 expect(body.job).toBe('Sr. QA Engineer');
});

test('POST user with external JSON input', async ({ request }) => {
 // Resolve path relative to this test file
 const filePath = path.resolve(__dirname, '../resources/userRequestPayload.json');
 const userData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

 // Send POST request with API key
 const response = await request.post('https://reqres.in/api/users', {
   headers: {
     'Content-Type': 'application/json',
     'x-api-key': 'reqres-free-v1'
   },
   data: userData
 });

 // Validate response
 expect(response.status()).toBe(201);
 const responseBody = await response.json();
 console.log('Response:', responseBody);

 expect(responseBody.name).toBe(userData.name);
 expect(responseBody.job).toBe(userData.job);
});

test('POST request with POJO-like structure', async ({ request }) => {
  // Create a POJO-like object
  const user: UserPayload = {
    name: 'morpheus',
    job: 'leader',
    skills: ['java', 'Selenium'], // array of skills
    address: {
      "street": "123 New York",
       "city": "seatle"
    }

  };

  // Send POST request
  const response = await request.post('https://reqres.in/api/users', {
    data: user,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'reqres-free-v1' // your API key
    }
  });

  // Assertions
  expect(response.status()).toBe(201);

  const responseBody = await response.json();
  console.log(responseBody);

  // Validate response data
  expect(responseBody.name).toBe(user.name);
  expect(responseBody.job).toBe(user.job);
  expect(responseBody).toHaveProperty('id');
  expect(responseBody).toHaveProperty('createdAt');
});

test('POST request with nested JSON object and API key', async ({ request }) => {
  const user: UserPayload = {
    name: 'trinity',
    job: 'operator',
    skills: ['java', 'Selenium'],
    address: {
      "street": "123 New York",
       "city": "seatle"
    }
  };

  const response = await request.post('https://reqres.in/api/users', {
    data: user,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'reqres-free-v1' // your API key
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();
  console.log('Response Body:', responseBody);

  expect(responseBody.name).toBe(user.name);
  expect(responseBody.address.city).toBe(user.address.city);
});
test('GET Request From SafeGrpah', async ({ request }) => {
 const response = await request.get('https://services.share-pi.aarp.org/dbr/offers/locations', {
   headers: {
    
     'Content-Type': 'application/json'
   },
   params: {
      dbrOfferId: 'a94908a98e220fe25724206c52e40764',
      
    }
 });


 console.log('GET Status:', response.status());
 const body = await response.json();
 console.log('GET Response:', body);


 expect(response.ok()).toBeTruthy();// response.ok() returns true if the HTTP status code is in the 200–299 range.
// expect(response.status()).toBe(200);


 expect(body.data.length).toBeGreaterThan(0);
});

