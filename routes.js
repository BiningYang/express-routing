import fetch from "node-fetch";

// /hello: returns a callback function
export const hello = () => {
  return (req, res) => {
    res.send("Hello World!");
  };
};

// /api/names: async/await + fetch + map + join
export const apiNames = async (req, res) => {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";

  let data;

  try {
    const response = await fetch(url);
    data = await response.json();
  } catch (err) {
    res.status(500).send("Error fetching data.");
    return;
  }

  const output = data
    .map((user) => `${user.username} - ${user.id}`)
    .join("<br>");

  res.send(output);
};
