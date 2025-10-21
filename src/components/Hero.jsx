import heroImage from "../assets/images/copy-space-italian-food-ingredients.jpg";
import { Link } from "react-router-dom";


const Hero = () => {
  return (
    <section
  className="bg-cover bg-center bg-no-repeat h-[80vh] flex items-center justify-center text-center"
  style={{ backgroundImage: `url(${heroImage})` }}
>
  <div className="pt-10 max-w-xl mx-auto">
    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-600 mb-4">
      Delicious Meals Delivered To Your Table
    </h1>
    <p className="text-gray-700 text-base sm:text-lg mb-6">
      Enjoy best food from our chefs – fresh, hot, and packed with flavor. Dine in or order online!
    </p>
    <Link
      to="/menu"
      className="inline-block px-6 py-3 bg-orange-600 text-white font-semibold rounded hover:bg-orange-700 transition"
    >
      View Menu
    </Link>
  </div>
</section>

  );
};

export default Hero;
