import axios from "axios";
import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";

const Home = () => {
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function getCategory() {
      try {
        const response = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/categories.php",
        );
        setCategory(response.data.categories);
        // console.log(response.data.categories);
      } catch {
        setError("Faild to fetch data");
      } finally {
        setLoading(false);
      }
    }
    getCategory();
  }, []);
  return (
    <>
      <div className="bg-[#FFF7ED]">
        <div className="container m-auto text-center py-20">
          <span className="text-[#FF6900]">DISCOVER DELICIOUS RECIPES</span>
          <h1 className="text-6xl font-bold m-7">
            Cook Something <span className="text-[#FF6900]">Amazing</span>
          </h1>
          <p className="text-gray-500">
            Discover delicious recipes from around the world and find your next
            favorite meal.
          </p>
        </div>
      </div>
      <div className="bg-[#F9FAFB] ">
        <section className="container mx-auto  py-16 px-6">
          <span className="text-orange-500">EXPLORE</span>
          <h2 className="text-4xl font-bold mb-2">Recipe Categories</h2>
          <p className="text-gray-600 text-sm">
            {" "}
            choose your Favoirte Category
          </p>
          {loading && (
            <p className="text-center text-orange-500 text-xl">Loading </p>
          )}
          {error && <p className="text-center text-red-500 text-xl">{error}</p>}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {category.map((item) => {
                return <RecipeCard key={item.idCategory} category={item} />;
              })}
            </div>
          )}
        </section>
      </div>
    </>
  );
};
export default Home;
