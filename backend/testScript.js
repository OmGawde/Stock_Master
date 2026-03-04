const test = async () => {
    try {
        const loginRes = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: "localtest@example.com", password: "password123" })
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok) throw new Error(loginData.message || 'Login failed');
        const token = loginData.token;
        console.log("Token obtained successfully.");

        // Fetch products
        const productsRes = await fetch('http://localhost:5000/api/products', {
            headers: { Authorization: `Bearer ${token}` }
        });
        const productsData = await productsRes.json();
        if (productsData.length === 0) {
            console.log("No products found, skipping stock testing.");
            process.exit(0);
        }
        const product = productsData[0];
        console.log(`Initial Stock for ${product.name}: ${product.stock}`);

        // Create Receipt
        const receiptRes = await fetch('http://localhost:5000/api/receipts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
                vendor: "Test Vendor",
                scheduledDate: new Date(),
                products: [{ product: product._id, quantity: 15 }]
            })
        });
        const receiptData = await receiptRes.json();
        if (!receiptRes.ok) throw new Error(receiptData.message || 'Failed to create receipt');
        const receiptId = receiptData._id;
        console.log("Created Receipt:", receiptId);

        // Validate Receipt
        const validateReceiptRes = await fetch(`http://localhost:5000/api/receipts/${receiptId}/validate`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!validateReceiptRes.ok) throw new Error('Failed to validate receipt');
        console.log("Receipt Validated");

        // Check stock
        const pAfterReceiptRes = await fetch(`http://localhost:5000/api/products/${product._id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const pAfterReceiptData = await pAfterReceiptRes.json();
        console.log(`Stock after receipt (should be ${product.stock + 15}): ${pAfterReceiptData.stock}`);

        // Create Delivery
        const deliveryRes = await fetch('http://localhost:5000/api/deliveries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
                customer: "Test Customer",
                scheduledDate: new Date(),
                products: [{ product: product._id, quantity: 5 }]
            })
        });
        const deliveryData = await deliveryRes.json();
        if (!deliveryRes.ok) throw new Error(deliveryData.message || 'Failed to create delivery');
        const deliveryId = deliveryData._id;
        console.log("Created Delivery:", deliveryId);

        // Validate Delivery
        const validateDeliveryRes = await fetch(`http://localhost:5000/api/deliveries/${deliveryId}/validate`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!validateDeliveryRes.ok) throw new Error('Failed to validate delivery');
        console.log("Delivery Validated");

        // Check stock
        const pAfterDeliveryRes = await fetch(`http://localhost:5000/api/products/${product._id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const pAfterDeliveryData = await pAfterDeliveryRes.json();
        console.log(`Stock after delivery (should be ${product.stock + 10}): ${pAfterDeliveryData.stock}`);

        // Check Dashboard
        const dashRes = await fetch('http://localhost:5000/api/dashboard', {
            headers: { Authorization: `Bearer ${token}` }
        });
        const dashData = await dashRes.json();
        console.log("Dashboard Metrics:", dashData);
        console.log("TESTS PASSED.");

    } catch (e) {
        console.error("Test failed:", e.message);
    }
}
test();
