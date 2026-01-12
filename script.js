script.js
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Order submitted successfully! (Demo)");
});
function openShop(type) {
  alert(
    type + " Shop\n\n" +
    "Step 1: Select Product\n" +
    "Step 2: Choose Size\n" +
    "Step 3: Confirm Order\n" +
    "Status: Pending Payment (Demo)"
  );
}

