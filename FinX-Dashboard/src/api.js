const BASE_URL = "http://localhost:8080";

// LOGIN
export async function login(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    return data;
  } catch {
    return { success: false, message: "Server not reachable" };
  }
}

export async function signup(fullName, email, password) {
  try {
    const response = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password }) // ✅ correct
    });

    const data = await response.json();
    return data;
  } catch {
    return { success: false, message: "Server not reachable" };
  }
}



// GET REGISTRATIONS
export async function getRegistrations() {
  try {
    const res = await fetch(`${BASE_URL}/api/registration/all`);
    const data = await res.json();
    return { success: true, data };
  } catch {
    return { success: false };
  }
}

// GET NOMINATIONS
export async function getNominations() {
  try {
    const res = await fetch(`${BASE_URL}/api/nomination/all`);
    const data = await res.json();
    return { success: true, data };
  } catch {
    return { success: false };
  }
}
