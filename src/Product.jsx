import "./Product.css";
import Price from "./Price";

function Product({ title, idx }) {
  let oldPrices = ["12,495", "11,900", "1,599", "599"];
  let newPrices = ["8,999", "9,199", "899", "278"];
  let description = [
    ["8,000 DPI", "5 Programmatical Button"],
    ["intuitive surface", "designed for iPad Pro"],
    ["designed for iPad Pro", "high bass"],
    ["wireless", "inbuilt mic"],
  ];

  return (
    <div className="Product">
      <div className="content">
        <h4>{title}</h4>
        <p>{description[idx][0]}</p>
        <p>{description[idx][1]}</p>
      </div>

      {/* Price bar sticks to bottom */}
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}

export default Product;
