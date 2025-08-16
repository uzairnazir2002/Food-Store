const [triggerCartAnimation, setTriggerCartAnimation] = useState(false);

const addToCart = (item) => {
  setCartItems((prevItems) => {
    const exists = prevItems.find((i) => i.id === item.id);
    if (exists) {
      return prevItems.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    }
    return [...prevItems, { ...item, quantity: 1 }];
  });
  setIsCartOpen(true);
  setTriggerCartAnimation(true);
  setTimeout(() => setTriggerCartAnimation(false), 300); // animation duration
};
