import React, { useEffect } from "react";

function Example() {
  useEffect(() => {
    console.log("Component mounted!");
  }, []);

  return <h1>Hello World</h1>;
}

export default Example;