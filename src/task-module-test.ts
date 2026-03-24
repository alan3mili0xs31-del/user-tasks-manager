import axios, {AxiosError} from 'axios';
import type { User } from './models/user.model.js';
import { TaskStatus, type Task } from './models/task.model.js';
import { testLogin, testRegister } from './registration-login-test.js';
import type { CreateTaskDTO } from './dtos/task.dtos.js';
import { describe } from 'node:test';

const token1 = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJhbGFuMDEiLCJwYXNzd29yZCI6IiQyYiQxMCRaUzZFcEc0ZEpRbmw0SldsazJmN2dleFVQVWo3MDkyT21wMmNvUWVCdEt0QUtXOTdFLnlzQyIsImNyZWF0ZWRBdCI6IjIwMjYtMDMtMjFUMDM6Mjk6MjYuOTI3WiIsInVwZGF0ZWRBdCI6IjIwMjYtMDMtMjFUMDM6Mjk6MjYuOTI3WiIsImlhdCI6MTc3NDA2Mzc2NiwiZXhwIjoxNzc0MDY3MzY2fQ.t3UljgD7xzFZx-E4LP4FIiZ6bAI0PtaHev7QAxynlK0';
const token2 = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJhbGxpc29uMDIiLCJwYXNzd29yZCI6IiQyYiQxMCR2aENVOTExQkpPTTVBQXhVZDJUZEt1Y1VxWWpJTk9wS2dOcDRlZncwZU1EUjlncGtzWEdWLiIsImNyZWF0ZWRBdCI6IjIwMjYtMDMtMjFUMDQ6MDY6NDkuMjAwWiIsInVwZGF0ZWRBdCI6IjIwMjYtMDMtMjFUMDQ6MDY6NDkuMjAwWiIsImlhdCI6MTc3NDA2NjI2MiwiZXhwIjoxNzc0MDY5ODYyfQ.UhWJX5uk82QbFWA_uBWDpygJT7rz9HAIRa4cXPoBeOU';
(async ()=>{
  console.clear();

  const data = {
    title: 'This a generic task',
    description: 'This task was created for testing',
    status: TaskStatus.COMPLETED
  };

  const getTasks = async () => {
    const getResult = await axios.get<Task[]>('http://localhost:3500/api/v1/tasks/', {
        headers: {
          Authorization: token1
        }
      }
    );
    console.log("list of tasks", getResult.data);
  }

  const createTask = async () => {
    const postResult = await axios.post('http://localhost:3500/api/v1/tasks/',
      JSON.stringify(data),
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: token2
        }
      }
    );
    console.log('New task', postResult.data);
  }

  const getTask = async () => {
    const postResult = await axios.get<Task>('http://localhost:3500/api/v1/tasks/4',
        {headers: {
          Authorization: token2
        }
      }
    );
    console.log('Task details', postResult.data);
  }

  const deleteTask = async () => {
    const postResult = await axios.delete<Task>('http://localhost:3500/api/v1/tasks/1',   {headers: {
          Authorization: token1
        }
      });
    console.log('Task was deleted?', postResult.data);
  }

    const updateTask = async () => {
    const postResult = await axios.patch<Task>('http://localhost:3500/api/v1/tasks/3', JSON.stringify(data),       {
        headers: {
          "Content-Type": "application/json",
          Authorization: token1
        }
      });
    console.log('Task updated', postResult.data);
  }

  try {
    await getTasks();
    //await createTask();
    //await getTask();
    //await deleteTask();
    //await updateTask();
  }
  catch (error) {
    console.log('ocurrio un error');
    //console.log(Object.keys(error as object));
    console.log((error as AxiosError).response?.data ?? 'Who knows');
  }
  })();
