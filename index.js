const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

function isNumeric(str) {
  return /^[0-9]+$/.test(str);
}

function isAlphabet(str) {
  return /^[a-zA-Z]+$/.test(str);
}

function alternatingCaps(str) {
  let result = "";
  let toggle = true;
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    result += toggle ? ch.toUpperCase() : ch.toLowerCase();
    toggle = !toggle;
  }
  return result;
}

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data || [];

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    data.forEach((item) => {
      if (isNumeric(item)) {
        let num = parseInt(item, 10);
        sum += num;
        if (num % 2 === 0) {
          even_numbers.push(item.toString());
        } else {
          odd_numbers.push(item.toString());
        }
      } else if (isAlphabet(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        special_characters.push(item);
      }
    });

    let allAlphabetsConcat = alphabets.join("");
    let reversed = allAlphabetsConcat.split("").reverse().join("");
    let concat_string = alternatingCaps(reversed);

    const response = {
      is_success: true,
      user_id: "neha_sharma",
      email: "neha.sharma2022@vitstudent.ac.in",
      roll_number: "22BDS0088",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    };
    let jsonString = JSON.stringify(response, null, 2)
      .replace(/\[\s+([^\]]*?)\s+\]/gs, (m, inner) =>
        "[" + inner.replace(/\s+/g, " ") + "]"
      );

    res.setHeader("Content-Type", "application/json");
    res.status(200).send(jsonString);
  } catch (error) {
    res.status(500).json({ is_success: false, error: error.message });
  }
});

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

module.exports = app;
