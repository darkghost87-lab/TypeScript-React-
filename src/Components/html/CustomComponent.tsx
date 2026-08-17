import Greet from "../Greet";

const CustomeComponent = (props: React.ComponentProps<typeof Greet>) => {
  return (
    <>
      <h2>{props.firstName}</h2>
    </>
  );
};

export default CustomeComponent;
