import { initializeDataSource } from '../config/data-source';
import UserRepositoryAdapter from '../persistence/user.repository.adapter';
import UserMapperRepository from '../persistence/mapper/user.mapper.repository';

const userMapper = new UserMapperRepository();

const userRepositoryAdapter = new UserRepositoryAdapter(initializeDataSource, userMapper);

export { userRepositoryAdapter, userMapper };

export default {
  userRepositoryAdapter,
  userMapper,
};
