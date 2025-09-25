const express = require('express');
const app = express();
const port = process.env.PORT || 3000;   // <-- 3000 default
app.listen(port, '0.0.0.0', () => console.log(`App listening on port ${port}`));
app.get('/', (req, res) => res.send('QuickBlog Dummy App Running!'));

