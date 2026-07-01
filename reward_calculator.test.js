/**
 * UNIT TEST - MEGAMART REWARD CALCULATOR
 * Vai trò: Software Engineer in Test
 */

// ========================
// ASSERT HELPER
// ========================
function assertEquals(expected, actual, testName) {
    if (expected !== actual) {
        console.error(`❌ FAILED: ${testName}`);
        console.error(`   Expected: ${expected}, but got: ${actual}`);
        throw new Error(`Test FAILED: ${testName}`);
    } else {
        console.log(`✅ PASSED: ${testName}`);
    }
}

// ========================
// TEST CASES
// ========================

// MEMBER TEST
function testMemberNormal() {
    const result = calculateRewardPoints("MEMBER", 200000);
    assertEquals(20, result, "MEMBER - 200,000 VND");
}

// VIP BELOW BOUNDARY
function testVIPBelow500k() {
    const result = calculateRewardPoints("VIP", 499999);
    assertEquals(49, result, "VIP - 499,999 VND (below boundary)");
}

// VIP EXACT BOUNDARY (CRITICAL TEST)
function testVIPExact500k() {
    const result = calculateRewardPoints("VIP", 500000);
    assertEquals(100, result, "VIP - 500,000 VND (boundary case)");
}

// VIP ABOVE BOUNDARY
function testVIPAbove500k() {
    const result = calculateRewardPoints("VIP", 500001);
    assertEquals(100, result, "VIP - 500,001 VND (above boundary)");
}

// INVALID CUSTOMER TIER
function testInvalidTier() {
    const result = calculateRewardPoints("GUEST", 100000);
    assertEquals(-1, result, "INVALID TIER");
}

// ZERO VALUE EDGE CASE
function testZeroOrder() {
    const result = calculateRewardPoints("MEMBER", 0);
    assertEquals(0, result, "MEMBER - 0 VND");
}

// ========================
// TEST RUNNER
// ========================
function runAllTests() {
    console.log("🚀 Starting Unit Tests for Reward Calculator...\n");

    testMemberNormal();
    testVIPBelow500k();
    testVIPExact500k();
    testVIPAbove500k();
    testInvalidTier();
    testZeroOrder();

    console.log("\n🎉 ALL TESTS PASSED!");
}

// ========================
// EXECUTE TESTS
// ========================

// IMPORTANT: ensure calculateRewardPoints exists
if (typeof calculateRewardPoints !== "function") {
    throw new Error("calculateRewardPoints is not defined! Import your main file first.");
}

runAllTests();