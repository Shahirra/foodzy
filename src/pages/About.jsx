import heroImg from "../assets/images/copy-space-italian-food-ingredients.jpg";
import storyImg from "../assets/images/vegetables.jpg"


function AboutUs() {
  return (
    <div className="text-gray-800">
      {/* Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="p-8 text-center w-1/2 ">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-4 text-shadow-lg">
            Passion for Food, Served Fresh Every Day
          </h1>
          <p className="text-lg">
            At Foodzy, every bite tells a story of love, taste, and tradition.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-6xl mx-auto p-6 md:p-10 flex flex-col md:flex-row gap-10 items-center">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-orange-600 mb-4">Our Story</h2>
          <p className="text-lg leading-relaxed">
            Foodzy began with a dream: to bring authentic, mouth-watering dishes
            to your table using only the freshest ingredients. From a small family
            kitchen to a full-fledged online restaurant, we’ve grown with one
            mission – to serve happiness through food.
          </p>
        </div>

        <div className="md:w-1/2">
          <img
            src={storyImg}
            alt="Our Story"
            className="rounded shadow-lg"
          />
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-orange-50 py-12 px-4 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-4">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
          To make high-quality, flavorful meals accessible and convenient for everyone.
          Whether you're craving comfort food or exploring new tastes, Foodzy brings
          a curated culinary experience right to your door.
        </p>
      </section>
    </div>
  );
}

export default AboutUs;
