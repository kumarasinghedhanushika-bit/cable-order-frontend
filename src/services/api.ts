        const API_BASE_URL = "http://localhost:5000/api";

        // product-related API functions
        export async function getProducts() {
        const response = await fetch(`${API_BASE_URL}/products`);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        return response.json();
        }

        export async function getDrums() {
        const response = await fetch(`${API_BASE_URL}/drums`);

        if (!response.ok) {
            throw new Error("Failed to fetch drums");
        }

        return response.json();
        }

        export async function getCustomers() {
        const response = await fetch(`${API_BASE_URL}/customers`);

        if (!response.ok) {
            throw new Error("Failed to fetch customers");
        }

        return response.json();
        }

        export async function getOrders() {
        const response = await fetch(`${API_BASE_URL}/orders`);

        if (!response.ok) {
            throw new Error("Failed to fetch orders");
        }

        return response.json();
        }

        export async function getStock() {
        const response = await fetch(`${API_BASE_URL}/stock`);

        if (!response.ok) {
            throw new Error("Failed to fetch stock");
        }

        return response.json();
        }


    // drum-related API functions
    export async function createDrum(drumData: Record<string, unknown>) {
    const response = await fetch(`${API_BASE_URL}/drums`, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(drumData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create drum");
    }

    return data;
    }



    export async function updateDrum(id: number, drumData: Record<string, unknown>) {
    const response = await fetch(`${API_BASE_URL}/drums/${id}`, {
        method: "PUT",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(drumData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update drum");
    }

    return data;
    }

    export async function deleteDrum(id: number) {
    const response = await fetch(`${API_BASE_URL}/drums/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to delete drum");
    }

    return data;
    }

    // customer-related API functions
    export async function createCustomer(customerData: Record<string, unknown>) {
    const response = await fetch(`${API_BASE_URL}/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customerData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create customer");
    }

    return data;
    }


    export async function updateCustomer(
    id: number,
    customerData: Record<string, unknown>
    ) {
    const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customerData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update customer");
    }

    return data;
    }

    export async function deleteCustomer(id: number) {
    const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to delete customer");
    }

    return data;
    }

    //order api function


    export async function createOrder(orderData: {
    orderNumber: string;
    customerId: number;
    }) {
    const response = await fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create order");
    }

    return data;
    }

    export async function createOrderLine(lineData: {
    orderId: number;
    productId: number;
    lengthMetres: number;
    }) {
    const response = await fetch(`${API_BASE_URL}/order-lines`, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(lineData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create order line");
    }

    return data;
    }


    
    export async function updateOrder(
  id: number,
  orderData: {
    orderNumber: string;
    customerId: number;
  }
) {
  const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update order");
  }

  return data;
}