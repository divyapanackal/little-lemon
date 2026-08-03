import Button from "../components/Button";
import bannerImg from "../assets/banner.jpg";
import greekSaladImg from "../assets/greeksalad.jpg";
import specialOne from "../assets/lemondessert.jpg";
import specialTwo from "../assets/bruchetta.svg";
import testimonialOne from "../assets/avatar-1.png";
import testimonialTwo from "../assets/avatar-2.png";
import aboutOne from "../assets/restaurant.jpg";
import aboutTwo from "../assets/Mario.jpg";

export default function HomePage() {
  return (
    <div>
      <section className="banner">
        <div className="container">
          <div className="banner-left">
            <h1>Little Lemon</h1>
            <span>Chicago</span>
            <p>
              We are a family owned Mediterranean restuaurant, focused on
              traditional recipies served with a modern twist.
            </p>
            <Button className="btn-primary">Reserve a Table</Button>
          </div>
          <div className="banner-right">
            <img src={bannerImg} alt="banner" />
          </div>
        </div>
      </section>
      <section className="specials">
        <div className="container">
          <header>
            <h2>This week specials</h2>
            <div>
              <Button className="btn-primary">Online Menu</Button>
            </div>
          </header>

          <div>
            <ul className="specials-list">
              <li>
                <img src={greekSaladImg} alt="saldd" />
                <div className="specials-list-info">
                  <div className="specials-title">
                    <h3>Greek salad</h3>
                    <span>$12.99</span>
                  </div>
                  <p>
                    Greek salad, choriatiki or horiatiki is a salad in Greek
                    cuisine generally made with pieces of tomatoes, cucumbers,
                    onion, feta cheese, and olives and dressed with salt, Greek
                    oregano, lemon juice and olive oil. Common additions include
                    green bell pepper or caper berries.
                  </p>
                  <p className="order">Order a delivery</p>
                </div>
              </li>
              <li>
                <img src={specialTwo} alt="sald" />
                <div className="specials-list-info">
                  <div className="specials-title">
                    <h3>Bruchetta</h3>
                    <span>$12.99</span>
                  </div>
                  <p>
                    Greek salad, choriatiki or horiatiki is a salad in Greek
                    cuisine generally made with pieces of tomatoes, cucumbers,
                    onion, feta cheese, and olives and dressed with salt, Greek
                    oregano, lemon juice and olive oil. Common additions include
                    green bell pepper or caper berries.
                  </p>
                  <p className="order">Order a delivery </p>
                </div>
              </li>
              <li>
                <img src={specialOne} alt="sald" />
                <div className="specials-list-info">
                  <div className="specials-title">
                    <h3>Lemon Dessert</h3>
                    <span>$12.99</span>
                  </div>
                  <p>
                    Greek salad, choriatiki or horiatiki is a salad in Greek
                    cuisine generally made with pieces of tomatoes, cucumbers,
                    onion, feta cheese, and olives and dressed with salt, Greek
                    oregano, lemon juice and olive oil. Common additions include
                    green bell pepper or caper berries.
                  </p>
                  <p className="order">Order a delivery </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="testimonials">
        <div className="container">
          <h2>Testimonials</h2>
          <div>
            <ul className="testimonial-list">
              <li>
                <span className="star"></span>
                <div className="testi-avatar">
                  <span>
                    <img src={testimonialOne} alt="" />
                  </span>
                  <strong>Sarah Willson</strong>
                </div>
                <p>
                  Apparently we had reached a great height in the atmos, for the
                  sky was a dead black, and the stars had ceased to twinkle.
                </p>
              </li>
              <li>
                <span className="star"></span>
                <div className="testi-avatar">
                  <span>
                    <img src={testimonialTwo} alt="" />
                  </span>
                  <strong>Richard Mark</strong>
                </div>
                <p>
                  Apparently we had reached a great height in the atmos, for the
                  sky was a dead black, and the stars had ceased to twinkle.
                </p>
              </li>
              <li>
                <span className="star"></span>
                <div className="testi-avatar">
                  <span>
                    <img src={testimonialOne} alt="" />
                  </span>
                  <strong>Sarah Willson</strong>
                </div>
                <p>
                  Apparently we had reached a great height in the atmos, for the
                  sky was a dead black, and the stars had ceased to twinkle.
                </p>
              </li>
              <li>
                <span className="star"></span>
                <div className="testi-avatar">
                  <span>
                    <img src={testimonialOne} alt="" />
                  </span>
                  <strong>Sarah Willson</strong>
                </div>
                <p>
                  Apparently we had reached a great height in the atmos, for the
                  sky was a dead black, and the stars had ceased to twinkle.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="about">
        <div className="container">
          <div className="panel-left">
            <h2>Little Lemon</h2>
            <span>Chicago</span>
            <p>
              When, while the lovely valley teems with vapour around me, and the
              meridian sun strikes the upper surface of the impenetrable foliage
              of my trees, and but a few stray gleams steal into the inner
              sanctuary, I throw myself down among the tall grass by the
              trickling stream; and, as I lie close to the earth, a thousand
              unknown plants are noticed by me.
            </p>
          </div>
          <div className="panel-right">
            <img src={aboutOne} alt="" className="img-norm" />
            <img src={aboutTwo} alt="" className="img-pos" />
          </div>
        </div>
      </section>
    </div>
  );
}
