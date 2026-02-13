/*
  Handles reading and writing data files.
  Acts like a simple database.
*/

const fs = require("fs");

// Read data from file
exports.readData = (path) => {
  const content = fs.readFileSync(path, "utf-8");
  return JSON.parse(content);
};

// Save data into file
exports.writeData = (path, data) => {
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
};
