function OrderSummary({ items }) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price * items[i].quantity;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4">Order Summary</h3>
      <ul className="divide-y divide-[#e5e7eb]">
        {items.map(function (item) {
          return (
            <li key={item.id} className="py-3 flex justify-between">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          );
        })}
      </ul>
      <div className="border-t pt-4 mt-4 flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default OrderSummary;