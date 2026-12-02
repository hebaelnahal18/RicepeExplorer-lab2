import { NavLink } from "react-router";

function RecipeCard({ category }) {
  return (
    <>
      <NavLink
        to={`/category/${category.strCategory}`}
        className="group overflow-hidden rounded-2xl bg-white shadow-md mt-5 "
      >
        <div className="overflow-hidden">
          <img
            src={category.strCategoryThumb}
            alt={category.strCategory}
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className=" min-h-20  p-4 mb-2">
          <h3 className="text-lg font-bold leading-7 text-gray-800 mb-2">
            {category.strCategory}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-5">
            {category.strCategoryDescription}
          </p>
        </div>
      </NavLink>
    </>
  );
}

export default RecipeCard;
