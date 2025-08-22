// src/app/api/v1/users/route.js

export async function GET(request) {
  try {
    // Sample data to return
    const usersWithFruits = [
      { name: "John", fruit: "Apple" },
      { name: "Alice", fruit: "Banana" },
      { name: "Bob", fruit: "Cherry" },
      { name: "Eve", fruit: "Date" },
      { name: "Charlie", fruit: "Elderberry" }
    ];

    // Return the data as a JSON response
    return new Response(JSON.stringify(usersWithFruits), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });

  } catch (error) {
    console.error('API Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}
