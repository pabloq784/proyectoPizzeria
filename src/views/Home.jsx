import pizzas from "../data/pizzas";
import CardPizza from "./CardPizza";

const Home = () => {
  return (
    <div className="container">
      <div className="row">
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
            name={pizza.name}
            price={pizza.price}
            ingredients={pizza.ingredients}
            img={pizza.img}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;