import config from '../config/config.js';
import app from '../app.js';

app.listen(config.port, () => {
  console.log(`Server running on URL: http://localhost:${config.port}`);
});
