import React from "react";
import "./slideshow.css";

export default function Slideshow() {
  const images = [
    { src: "https://png.pngtree.com/png-vector/20240710/ourmid/pngtree-burger-with-floating-ingredient-png-image_13054386.png" },
    { src: "https://static.vecteezy.com/system/resources/previews/053/718/613/non_2x/refreshing-lemon-mint-drink-in-a-glass-with-fresh-ingredients-free-png.png" },
    { src: "https://static.vecteezy.com/system/resources/previews/059/465/296/non_2x/a-tall-glass-filled-with-a-strawberry-milkshake-topped-with-whipped-cream-and-a-strawberry-slice-transparent-background-free-png.png" },
    { src: "https://png.pngtree.com/png-vector/20231013/ourmid/pngtree-ice-cream-sundae-png-image_10157149.png" },
    { src: "https://static.vecteezy.com/system/resources/previews/027/144/824/non_2x/tasty-red-velvet-ice-cream-bowl-isolated-on-transparent-background-free-png.png" },
    { src: "https://static.vecteezy.com/system/resources/previews/054/634/952/non_2x/blueberry-ice-cream-with-blueberries-on-a-transparent-background-free-png.png" },
    { src: "https://png.pngtree.com/png-vector/20250111/ourmid/pngtree-vanilla-cream-filled-in-chocolate-biscuit-on-transparent-background-png-image_15141432.png" },
    { src: "https://rosepng.com/wp-content/uploads/elementor/thumbs/sharia_full_chocolate_cake_isoalted_on_white_background_1ac0eb62-0c08-4e10-89c1-c5ba4d119034-photoroom-png-photoroom-copy-qcjb3fqxouko2frlpvgcjjko81bj5b28rpwka9h7z4.png" },
    { src: "https://png.pngtree.com/png-vector/20250506/ourmid/pngtree-colorful-falooda-dessert-drink-with-ice-cream-and-nuts-png-image_16157931.png" },
    { src: "https://png.pngtree.com/png-vector/20240913/ourmid/pngtree-sandwich-png-image_12894796.png" }
  ];

  return (
    <div className="slider">
      <div className="slide-track">
        {images.concat(images).map((item, index) => (
          <img key={index} src={item.src} className="slide-img" alt="" />
        ))}
      </div>
    </div>
  );
}
