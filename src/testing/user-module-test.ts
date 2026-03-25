import axios, {AxiosError} from 'axios';
import type { User } from './../models/user.model.js';

export const token = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJhbGFuMDEiLCJwYXNzd29yZCI6IiQyYiQxMCRmajFFUUl1Llp3NFowaWtCY0ROcnRlTTcyRG5maVpkT1hINVRqdTkzVjZFTkVxbjNwWG4vMiIsImNyZWF0ZWRBdCI6IjIwMjYtMDMtMjFUMDI6MDg6NDYuNzM3WiIsInVwZGF0ZWRBdCI6IjIwMjYtMDMtMjFUMDI6MDg6NDYuNzM3WiIsImlhdCI6MTc3NDA1ODk0NSwiZXhwIjoxNzc0MDYyNTQ1fQ.SVP4zjyvNbvfoAV3FNYUzra6_qAnOhLdDFK-ZyEYruE';

(async ()=>{
  console.clear();

  const getUserTest = async () => {
    const getResult = await axios.get<User>('http://localhost:3500/api/v1/users/profile', {
      headers: {
        Authorization: token
      }
    }
    );
    console.log("User details", getResult.data);
  };

  try {
    //await testRegister();
    //await testLogin();
    // await gets();
    // await getUserTest();
  }
  catch (error) {
    console.log('ocurrio un error');
    //console.log(Object.keys(error as object));
    console.log((error as AxiosError).response?.data ?? 'Who knows');
  }
  });
