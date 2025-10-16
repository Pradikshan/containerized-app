import express from 'express';

const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
  res.json({
    success: true,
    statusCode: 200,
    message: "Hello World!"
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
