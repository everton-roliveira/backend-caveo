import { initializeDataSource } from '../config/data-source';
import UserRepositoryAdapter from '../persistence/user.repository.adapter';

const userRepositoryAdapter = new UserRepositoryAdapter(initializeDataSource);

export { userRepositoryAdapter };

export default {
  userRepositoryAdapter
};
