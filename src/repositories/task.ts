import {type Task} from '../models/task.model.js';

let data = [
    {
      "id": 1,
      "title": "This is appointment #1",
      "description": "Description example",
      "status": "pending",
      "user": {
        "id": 1,
        "username": "alan01",
        "password": "fjafjdslfadff",
        "createdAt": new Date(2025, 1, 4),
        "updatedAt": new Date(2025, 2, 12)
      },
      "createdAt": new Date(2025, 1, 4),
      "updatedAt": new Date(2025, 2, 12)
    },
    {
      "id": 2,
      "title": "This is appointment #2",
      "description": "Description example",
      "status": "cancelled",
      "user": {
        "id": 1,
        "username": "alan01",
        "password": "fjafjdslfadff",
        "createdAt": new Date(2025, 1, 4),
        "updatedAt": new Date(2025, 2, 12)
      },
      "createdAt": new Date(2025, 1, 2),
      "updatedAt": new Date(2026, 1, 5)
    }
  ];

  export default data;
