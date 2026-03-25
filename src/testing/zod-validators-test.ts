import {BaseModelSchema, type BaseModel} from './../models/base.model.js';

(()=>{
  const input: BaseModel = {
    id: 1,
    createdAt: new Date(),
    updatedAt: new Date(2026,2,25)
  };
  const result = BaseModelSchema.safeParse(input);

  if (result.success)
    console.log(result.data);
  else 
    console.log(result.error.issues);
})();