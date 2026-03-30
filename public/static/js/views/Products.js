import AbstractViews from "./AbstractViews.js";

export default class Products extends AbstractViews {
  constructor() {
    super();
    this.setTitle("Homepage | Products");
  }

  async getHtml() {
    return `
    <main>
      <section class="product-grid">
        <div class="product-div" data-test-id="product-div">
          <div class="product-item" data-test-id="product-item">
            <img
              class="product-img"
              src="../static/img/blue-specialty-cc.png"
              alt="Coffee beans in a signature metallic blue foil"
            />
            <h3>Blue Velvet Roast</h3>
            <p class="product-description">
              A rich, full-bodied roast with notes of dark chocolate and berry.
              Our light-shielding blue bag ensures every brew stays as vibrant
              as the first.
            </p>
            <button class="add-to-cart-btn" data-test-id="add-to-cart-btn">
              Add to cart
            </button>
          </div>
        </div>
        <div class="product-div" data-test-id="product-div">
          <div class="product-item" data-test-id="product-item">
            <img
              class="product-img"
              src="../static/img/blue-specialty-cc.png"
              alt="Coffee beans in a signature metallic blue foil"
            />
            <h3>Blue Velvet Roast</h3>
            <p class="product-description">
              A rich, full-bodied roast with notes of dark chocolate and berry.
              Our light-shielding blue bag ensures every brew stays as vibrant
              as the first.
            </p>
            <button class="add-to-cart-btn" data-test-id="add-to-cart-btn">
              Add to cart
            </button>
          </div>
        </div>
        <div class="product-div" data-test-id="product-div">
          <div class="product-item" data-test-id="product-item">
            <img
              class="product-img"
              src="../static/img/blue-specialty-cc.png"
              alt="Coffee beans in a signature metallic blue foil"
            />
            <h3>Blue Velvet Roast</h3>
            <p class="product-description">
              A rich, full-bodied roast with notes of dark chocolate and berry.
              Our light-shielding blue bag ensures every brew stays as vibrant
              as the first.
            </p>
            <button class="add-to-cart-btn" data-test-id="add-to-cart-btn">
              Add to cart
            </button>
          </div>
        </div>
      </section>
    </main>
    `;
  }
}
