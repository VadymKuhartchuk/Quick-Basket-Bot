import { IProduct, Product } from '@/models';

class UserRepository {
  findAll(): Promise<IProduct[]> {
    return Product.find().exec();
  }

  findById(id: number): Promise<IProduct | null> {
    return Product.findOne({ id }).exec();
  }
}

export const productRepository = new UserRepository();
