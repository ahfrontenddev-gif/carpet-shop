import LengthProducts from "./LengthProducts";
import Select from "./Select";


const Toolbar = () => {

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold text-(--color-forest)">
          محصولات فروشگاه
        </h2>
        <LengthProducts />
      </div>
      <Select />
    </div>
  );
};

export default Toolbar;
