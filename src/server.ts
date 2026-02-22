import 'dotenv/config';
import app from './app';

const port = Number(process.env.PORT || 8001);

if (Number.isNaN(port)) {
  throw new Error(`Invalid PORT value: ${process.env.PORT}`);
}

app.listen(port, '0.0.0.0', () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on http://0.0.0.0:${port}`);
});
