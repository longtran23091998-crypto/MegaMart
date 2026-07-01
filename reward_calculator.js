function calculateRewardPoints(customerTier, orderTotal) {
    let points = 0;

    if (customerTier === "MEMBER") {
        points = orderTotal / 10000;
    } 
    else if (customerTier === "VIP") {

        // FIX: phải dùng >= 500000
        if (orderTotal >= 500000) {
            points = (orderTotal / 10000) * 2;
        } else {
            points = orderTotal / 10000;
        }

    } else {
        return -1;
    }

    return Math.floor(points);
}