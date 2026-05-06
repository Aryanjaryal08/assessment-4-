import React, { useState } from "react";

function Example() {
  const [value, setValue] = useState(0);

  return (
    <div>
      <p>Value: {value}</p>
      <button onClick={() => setValue(value + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Example;