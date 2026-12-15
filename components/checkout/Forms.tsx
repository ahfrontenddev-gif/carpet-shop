import CustomerInformation from "./CustomerInformation";
import Address from "./Address";
import ButtonSell from "./ButtonSell";

const Forms = () => {
  return (
    <form className="space-y-3">
      <CustomerInformation />
      <Address />
      <ButtonSell />
    </form>
  );
};

export default Forms;
