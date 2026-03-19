import axios, {AxiosError} from 'axios';
import type { User } from './models/user.model.js';

(async ()=>{
  console.clear();

  const testRegister = async () => {
    const createResult = await axios.post<User>('http://localhost:3500/api/v1/auth/registration',
      JSON.stringify({username: 'alan01', password: 'uwuuuwuw'}), {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
    console.log("New user", createResult.data);
  }

    const testLogin = async () => {
    const createResult = await axios.post<User>('http://localhost:3500/api/v1/auth/login',
      JSON.stringify({username: 'allison01', password: 'uwuuuwuw'}), {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
    console.log("Logged user", createResult.data);
  }

  try {
    await testRegister();
    //await testLogin();
  }
  catch (error) {
    console.log('ocurrio un error');
    //console.log(Object.keys(error as object));
    console.log((error as AxiosError).response?.data ?? 'Who knows');
  }
  })();
