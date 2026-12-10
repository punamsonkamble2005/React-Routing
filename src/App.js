import logo from "./logo.svg";
import "./App.css";
import BasicRouting from "./basic-routing/BasicRouting";
import Portfolio from "./about/Portfolio";
import PlayerProfile from "./route-params/PlayerProfile";
import PlayerTask from "./route-params/PlayerTask";
import ProductTask from "./route-params/ProductTask";
import Estore from "./RoutingTask/Estore";
import PStore from "./RoutingTask/PStore";
import LazyLoading from "./lazy-loading/LazyLoading";

// C:\Users\HP\Desktop\WORKSPACE\Reactjs\routing-demo\src\RoutingTask\Estore.js
function App() {
  return (
    <div>
      {/* <BasicRouting /> */}
      {/* <Portfolio /> */}
      {/* <PlayerProfile /> */}
      {/* <PlayerTask /> */}
      {/* <ProductTask /> */}
      {/* <Estore /> */}
      {/* <Estore /> */}
      {/* <PStore /> */}
      <LazyLoading />
    </div>
  );
}

export default App;
