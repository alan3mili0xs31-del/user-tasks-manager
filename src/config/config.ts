import dotenv from 'dotenv';

dotenv.config();

interface Config {
  port: number;
  envString: string;
  secret: string;
};

// getting environment variables to inject them into this app
const config: Config = {
  port: parseInt(process.env.PORT as string) ?? 3200,
  envString: process.env.NODE_ENV as string,
  secret: process.env.SECRET_KEY as string
};

export default config;
