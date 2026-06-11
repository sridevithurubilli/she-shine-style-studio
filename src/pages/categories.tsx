import { useParams } from "react-router-dom";

const Categories = () => {
  const { type } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        {type ? `Category: ${type}` : "Select a Category"}
      </h1>
    </div>
  );
};

export default Categories;