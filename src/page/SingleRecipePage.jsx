import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

function SingleRecipePage() {
  const [singleCategory, setSingleCategory] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { strCategory } = useParams();

  useEffect(() => {
    async function getSingleCategory() {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${strCategory}`,
        );
        setSingleCategory(response.data.meals || []);
        //   console.log(response.data.meals);
      } catch {
        setError("Faild to fetch data");
      } finally {
        setLoading(false);
      }
    }
    getSingleCategory();
  }, [strCategory]);
  return (
    <>

    <div className='bg-[#F9FAFB]'>
      <section className="container mx-auto  py-16 px-6">
        <h2 className="text-4xl font-bold mb-2">{strCategory} Recipes</h2>
        <p className="text-gray-600 text-sm">
          Discover delicious {strCategory} recipes.
        </p>
        {loading && (
          <p className="text-center text-orange-500 text-xl">Loading ...</p>
        )}
        {error && <p className="text-center text-red-500 text-xl">{error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {singleCategory.map((item) => {
              return (
                <div
                  key={item.idMeal}
                  className="group overflow-hidden rounded-2xl bg-white shadow-md mt-5 "
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.strMealThumb}
                      alt={item.strMeal}
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex min-h-20 items-center justify-between gap-3 p-4">
                    <h3 className="text-lg font-bold leading-7 text-gray-800">
                      {item.strMeal}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
    </>
  );
}

export default SingleRecipePage;
