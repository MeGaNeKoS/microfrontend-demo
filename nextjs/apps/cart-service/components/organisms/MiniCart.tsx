import React, { useState, useEffect } from "react";
import { EventBus, getUser } from "@microshop/shared";
import CartBadge from "../atoms/CartBadge";

export default function MiniCart() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Fetch initial count
    const userId = getUser()?.id;
    const params = userId ? `?userId=${userId}` : "";
    fetch(`http://127.0.0.1:3003/api/count${params}`)
      .then((r) => r.json())
      .then((data) => setCount(data.count))
      .catch(() => {});

    const offCountChanged = EventBus.on("cart:count-changed", ({ count: c }) => {
      setCount(c);
    });

    const offCleared = EventBus.on("cart:cleared", () => {
      setCount(0);
    });

    return () => {
      offCountChanged();
      offCleared();
    };
  }, []);

  const handleClick = () => {
    EventBus.emit("navigate", { path: "/cart" });
  };

  return (
    <button
      onClick={handleClick}
      className="relative p-2 text-gray-600 hover:text-gray-900 cursor-pointer bg-transparent border-none text-xl"
      title="Cart"
    >
      {"\uD83D\uDED2"}
      <CartBadge count={count} />
    </button>
  );
}
