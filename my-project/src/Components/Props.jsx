function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function Props() {
  return (
    <div>
      <Greeting name="Aman" />
      <Greeting name="Rahul" />
    </div>
  );
}

export default Props;