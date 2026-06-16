import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Semilla de base de datos automática al arrancar
  async onApplicationBootstrap() {
    let defaultUser = await this.usersRepository.findOne({ where: { email: 'freelancer@example.com' } });
    if (!defaultUser) {
      console.log('Sembrando usuario inicial de pruebas...');
      defaultUser = this.usersRepository.create({
        email: 'freelancer@example.com',
        name: 'Rogelio Montalvo',
        password: 'password123', // Guardada en texto plano según especificación del examen
      });
      await this.usersRepository.save(defaultUser);
      console.log('Usuario de pruebas creado con éxito: freelancer@example.com / password123');
    } else {
      defaultUser.name = 'Rogelio Montalvo';
      await this.usersRepository.save(defaultUser);
      console.log('Nombre del usuario de pruebas actualizado a Rogelio Montalvo');
    }
  }

  async findOneByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }
}
