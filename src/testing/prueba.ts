import { AuthService } from "./../services/auth.service.js";
import { type CreateUserDTO } from "./../dtos/user.dtos.js";
import { UserMemoryRepo } from "./../repositories/user.repo.js";
import { AccessTokenProvider } from "./../services/access-token-provider.js";
(async ()=>{
  const data: CreateUserDTO = {
    username: 'alan012',
    password: 'helloworld'
  };

  const service = new AuthService(new UserMemoryRepo());

  try {
    const newUser = await service.register(data);
    // console.log(newUser);


    const newUser2 = await service.register(data);
    console.log(newUser2);

    const token = await service.login(data);
    console.log('token provided', token);

    const decoded = await new AccessTokenProvider().decodeToken(token);
    console.log(decoded);
  }
  catch (error) {
    console.log((error as Error).message);
  }

})
