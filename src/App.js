import "./App.css";
import Mycard from "./component/Mycard/Mycard";
import Myheader from "./component/Myheader/Myheader";
import Mylist from "./component/Mylist/Mylist";
import Myfooter from "./component/Myfooter/Myfooter";

function App() {
  return (
    <div>
      <Myheader />
      <div id="divStyle">
        <Mylist />
        <main id="mainStyle">
          <Mycard
            title="Mini мобильный телефон SERVO V310 DUOS"
            price="899"
            img="https://content.rozetka.com.ua/goods/images/big_tile/514333529.jpg"
          />
          <Mycard
            title="Геймпад Xbox Wireless Controller"
            price="2199"
            img="https://bi.ua/uploaded-images/products/size_650/589636_1.jpg"
          />
          <Mycard
            title="Игровая мышь Logitech G Pro X Superlight"
            price="3499"
            img="https://touch.com.ua/upload/iblock/3ce/j1p1jrme21weufdlhc02luwtm7jso2ks.png"
          />
          <Mycard
            title="Клавиатура механическая RK Royal Kludge RK84"
            price="1890"
            img="https://a.allegroimg.com/s1080/118c78/c6b9153c442d9be3ab584585ab84/RK84-KLAWIATURA-MECHANICZNA-80-75-RED-HOTSWAP-Tri-Mode-2-4G-Wireless-Typ-przelacznika-Cherry-MX-Brown"
          />
        </main>
      </div>
      <Myfooter />
    </div>
  );
}

export default App;
