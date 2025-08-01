const { test, expect } = require('@playwright/test');

test('make HTTP GET call', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/todos/1');
  expect(response.ok()).toBeTruthy();
  const data = await response.json();
  console.log(data);
});