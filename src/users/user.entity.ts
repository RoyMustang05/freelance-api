import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Service } from '../services/service.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class User {
  @ApiProperty({ description: 'ID autogenerado del usuario' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Correo electrónico único del freelancer' })
  @Column({ unique: true })
  email: string;

  @ApiProperty({ description: 'Nombre del freelancer' })
  @Column()
  name: string;

  @Column() // Contraseña necesaria para simular login
  password: string;

  @OneToMany(() => Service, (service) => service.provider)
  services: Service[];
}
